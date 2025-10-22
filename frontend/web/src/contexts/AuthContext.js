import React, { createContext, useState, useEffect, useContext } from 'react';
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  async function signup(email, password, userData) {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    
    // Update profile
    await updateProfile(user, {
      displayName: userData.username
    });

    // Create user document
    const userDoc = {
      uid: user.uid,
      email: user.email,
      username: userData.username,
      displayName: userData.displayName || userData.username,
      bio: userData.bio || '',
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
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await setDoc(doc(db, 'users', user.uid), userDoc);
    return user;
  }

  async function login(email, password) {
    return await signInWithEmailAndPassword(auth, email, password);
  }

  async function logout() {
    return await signOut(auth);
  }

  async function updateUserProfile(updates) {
    if (!currentUser) return;
    
    await updateDoc(doc(db, 'users', currentUser.uid), {
      ...updates,
      updatedAt: new Date().toISOString()
    });
    
    // Refresh user data
    const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
    setUserData(userDoc.data());
  }

  async function resetPassword(email) {
    return await sendPasswordResetEmail(auth, email);
  }

  async function deleteAccount() {
    if (!currentUser) return;
    
    // Mark user as deleted instead of actually deleting
    await updateDoc(doc(db, 'users', currentUser.uid), {
      deleted: true,
      deletedAt: new Date().toISOString()
    });
    
    // Delete authentication
    await currentUser.delete();
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            setUserData(userDoc.data());
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      } else {
        setUserData(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userData,
    signup,
    login,
    logout,
    updateUserProfile,
    resetPassword,
    deleteAccount
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
