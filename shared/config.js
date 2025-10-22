export const CONFIG = {
  // Firebase config (will be replaced with actual values from Firebase console)
  firebase: {
    apiKey: "your-api-key",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "your-app-id"
  },
  
  // App settings
  app: {
    name: "StoryHub",
    version: "1.0.0",
    supportEmail: "support@storyhub.com"
  },
  
  // Payment settings
  payments: {
    platformCommission: 0.3, // 30%
    currency: 'USD'
  },
  
  // Content settings
  content: {
    maxTitleLength: 100,
    maxBioLength: 500,
    maxChapterLength: 50000, // characters
    allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp'],
    maxImageSize: 5 * 1024 * 1024 // 5MB
  }
};

export const STORY_GENRES = [
  'Fantasy', 'Romance', 'Science Fiction', 'Mystery', 'Thriller',
  'Horror', 'Young Adult', 'Contemporary', 'Historical', 'Adventure',
  'Drama', 'Comedy', 'Action', 'Supernatural', 'Fan Fiction'
];

export const STORY_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived'
};

export const STORY_ACCESS = {
  FREE: 'free',
  PAID: 'paid'
};

export const USER_ROLES = {
  READER: 'reader',
  WRITER: 'writer',
  ADMIN: 'admin'
};

export const NOTIFICATION_TYPES = {
  NEW_CHAPTER: 'new_chapter',
  SALE: 'sale',
  COMMENT: 'comment',
  FOLLOW: 'follow',
  LIKE: 'like'
};