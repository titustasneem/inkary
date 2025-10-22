const functions = require('firebase-functions');
const admin = require('firebase-admin');
const stripe = require('stripe')(functions.config().stripe.secret);

admin.initializeApp();

// CORS configuration
const cors = require('cors')({ origin: true });

// User creation handler
exports.createUserProfile = functions.auth.user().onCreate(async (user) => {
  try {
    const userProfile = {
      uid: user.uid,
      email: user.email,
      username: user.email.split('@')[0] + Math.floor(Math.random() * 1000),
      displayName: user.displayName || user.email.split('@')[0],
      bio: '',
      profilePicture: '',
      role: 'reader',
      followers: [],
      following: [],
      readingList: [],
      bookmarks: {},
      purchasedStories: [],
      achievements: [],
      readingStats: {
        storiesRead: 0,
        chaptersRead: 0,
        readingTime: 0
      },
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };

    await admin.firestore().collection('users').doc(user.uid).set(userProfile);
    
    // Create public profile
    const publicProfile = {
      uid: user.uid,
      username: userProfile.username,
      displayName: userProfile.displayName,
      profilePicture: '',
      bio: '',
      followersCount: 0,
      storiesCount: 0,
      joinedAt: admin.firestore.FieldValue.serverTimestamp()
    };
    
    await admin.firestore().collection('publicProfiles').doc(user.uid).set(publicProfile);
    
    console.log(`User profile created for: ${user.uid}`);
  } catch (error) {
    console.error('Error creating user profile:', error);
  }
});

// Story creation handler
exports.onStoryCreate = functions.firestore
  .document('stories/{storyId}')
  .onCreate(async (snap, context) => {
    const story = snap.data();
    
    // Update user's stories count
    await admin.firestore().collection('users').doc(story.authorId).update({
      storiesCount: admin.firestore.FieldValue.increment(1)
    });
    
    // Update public profile
    await admin.firestore().collection('publicProfiles').doc(story.authorId).update({
      storiesCount: admin.firestore.FieldValue.increment(1)
    });
  });

// Payment intent creation
exports.createPaymentIntent = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { storyId, amount } = data;
  
  try {
    const storyDoc = await admin.firestore().collection('stories').doc(storyId).get();
    
    if (!storyDoc.exists) {
      throw new functions.https.HttpsError('not-found', 'Story not found');
    }

    const story = storyDoc.data();
    
    if (story.access !== 'paid') {
      throw new functions.https.HttpsError('failed-precondition', 'Story is not paid');
    }

    // Calculate commission (30% platform fee)
    const platformFee = Math.round(amount * 0.3 * 100); // in cents
    const authorAmount = Math.round(amount * 100) - platformFee;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        storyId,
        authorId: story.authorId,
        userId: context.auth.uid,
        platformFee: platformFee.toString(),
        authorAmount: authorAmount.toString()
      }
    });

    // Create payment record
    await admin.firestore().collection('payments').doc(paymentIntent.id).set({
      paymentIntentId: paymentIntent.id,
      storyId,
      authorId: story.authorId,
      userId: context.auth.uid,
      amount: amount,
      platformFee: platformFee / 100,
      authorAmount: authorAmount / 100,
      status: 'pending',
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });

    return {
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    };
  } catch (error) {
    console.error('Payment error:', error);
    throw new functions.https.HttpsError('internal', error.message);
  }
});

// Handle successful payment
exports.handlePaymentSuccess = functions.firestore
  .document('payments/{paymentId}')
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();

    // Check if payment status changed to succeeded
    if (before.status !== 'succeeded' && after.status === 'succeeded') {
      try {
        // Add story to user's purchased stories
        await admin.firestore()
          .collection('users')
          .doc(after.userId)
          .update({
            purchasedStories: admin.firestore.FieldValue.arrayUnion(after.storyId)
          });

        // Record transaction for author payout
        await admin.firestore()
          .collection('transactions')
          .add({
            storyId: after.storyId,
            authorId: after.authorId,
            userId: after.userId,
            amount: after.amount,
            platformFee: after.platformFee,
            authorAmount: after.authorAmount,
            paymentIntentId: after.paymentIntentId,
            status: 'completed',
            createdAt: admin.firestore.FieldValue.serverTimestamp()
          });

        // Send notification to author
        await admin.firestore()
          .collection('notifications')
          .add({
            userId: after.authorId,
            type: 'sale',
            title: 'New Story Sale!',
            message: `Your story earned $${after.authorAmount}`,
            read: false,
            createdAt: admin.firestore.FieldValue.serverTimestamp()
          });

        console.log(`Payment processed successfully for story: ${after.storyId}`);
      } catch (error) {
        console.error('Error processing payment success:', error);
      }
    }
  });

// New chapter notification
exports.onNewChapter = functions.firestore
  .document('chapters/{chapterId}')
  .onCreate(async (snap, context) => {
    const chapter = snap.data();
    
    if (chapter.isPublished) {
      try {
        // Get story details
        const storyDoc = await admin.firestore().collection('stories').doc(chapter.storyId).get();
        const story = storyDoc.data();
        
        // Get all users who have this story in their reading list
        const usersSnapshot = await admin.firestore()
          .collection('users')
          .where('readingList', 'array-contains', chapter.storyId)
          .get();

        const notifications = [];
        
        usersSnapshot.forEach(userDoc => {
          if (userDoc.id !== story.authorId) { // Don't notify the author
            notifications.push({
              userId: userDoc.id,
              type: 'new_chapter',
              title: 'New Chapter Available!',
              message: `"${story.title}" has a new chapter: ${chapter.title}`,
              storyId: chapter.storyId,
              chapterId: chapter.id,
              read: false,
              createdAt: admin.firestore.FieldValue.serverTimestamp()
            });
          }
        });

        // Batch create notifications (Firestore supports up to 500 per batch)
        const batch = admin.firestore().batch();
        const notificationsRef = admin.firestore().collection('notifications');
        
        notifications.forEach(notification => {
          const docRef = notificationsRef.doc();
          batch.set(docRef, notification);
        });

        await batch.commit();
        console.log(`Sent ${notifications.length} notifications for new chapter`);
      } catch (error) {
        console.error('Error sending new chapter notifications:', error);
      }
    }
  });

// Cleanup user data on deletion
exports.cleanupUserData = functions.auth.user().onDelete(async (user) => {
  try {
    const uid = user.uid;
    
    // Mark user data as deleted instead of actually deleting (for data integrity)
    await admin.firestore().collection('users').doc(uid).update({
      deleted: true,
      deletedAt: admin.firestore.FieldValue.serverTimestamp()
    });
    
    // Update public profile
    await admin.firestore().collection('publicProfiles').doc(uid).update({
      deleted: true,
      displayName: '[Deleted User]',
      bio: 'This user account has been deleted'
    });
    
    console.log(`Cleaned up data for user: ${uid}`);
  } catch (error) {
    console.error('Error cleaning up user data:', error);
  }
});