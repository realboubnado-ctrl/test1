# 🔥 Firebase Setup Guide

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `jameia-app`
4. Disable Google Analytics (optional for MVP)
5. Click "Create Project"

## Step 2: Add Web App

1. In Firebase Console, click the **Web** icon (</>)
2. Register app with nickname: `Jameia Web App`
3. Click "Register app"
4. Copy the Firebase configuration object

## Step 3: Configure Authentication

1. In Firebase Console → **Authentication**
2. Click "Get Started"
3. Enable **Phone** sign-in method
4. For testing, add test phone numbers:
   - Phone: `+966501234567`
   - Code: `1234`

## Step 4: Set Up Firestore

1. In Firebase Console → **Firestore Database**
2. Click "Create database"
3. Choose **Start in test mode** (for MVP)
4. Select location (e.g., `eur3` or closest to Saudi Arabia)

### Firestore Rules (for MVP testing)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null;
    }

    // Groups collection
    match /groups/{groupId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;

      // Group members subcollection
      match /members/{memberId} {
        allow read, write: if request.auth != null;
      }

      // Group payments subcollection
      match /payments/{paymentId} {
        allow read, write: if request.auth != null;
      }
    }
  }
}
```

## Step 5: Update App Configuration

Edit `src/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "jameia-app.firebaseapp.com",
  projectId: "jameia-app",
  storageBucket: "jameia-app.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

## Step 6: Initialize Collections (Optional)

You can use the Firebase Console to manually create initial documents:

### Create a test user:

Collection: `users`
Document ID: `test-user-1`

```json
{
  "name": "محمد أحمد",
  "phone": "+966501234567",
  "createdAt": "2024-03-20T12:00:00Z",
  "totalSavings": 12900,
  "groupsJoined": ["group-1", "group-2"]
}
```

### Create a test group:

Collection: `groups`
Document ID: `group-1`

```json
{
  "name": "جمعية الأسرة",
  "monthlyAmount": 500,
  "maxMembers": 10,
  "members": 5,
  "currentTurn": 2,
  "paymentDay": 5,
  "createdAt": "2024-01-15T12:00:00Z",
  "totalCollected": 2500,
  "creatorId": "test-user-1"
}
```

## 🔒 Security Notes

**⚠️ Important for Production:**

1. **Never commit** Firebase config with real credentials to public repos
2. Use **Environment Variables** for production:
   ```bash
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_domain
   ```
3. Update Firestore Rules to be more restrictive
4. Enable App Check for additional security
5. Set up Firebase Functions for backend logic

## 📱 Production Firestore Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper function
    function isAuthenticated() {
      return request.auth != null;
    }

    function isOwner(userId) {
      return request.auth.uid == userId;
    }

    // Users
    match /users/{userId} {
      allow read: if isAuthenticated();
      allow write: if isOwner(userId);
    }

    // Groups
    match /groups/{groupId} {
      allow read: if isAuthenticated() &&
                     request.auth.uid in resource.data.memberIds;
      allow create: if isAuthenticated();
      allow update, delete: if isAuthenticated() &&
                                resource.data.creatorId == request.auth.uid;

      match /members/{memberId} {
        allow read, write: if isAuthenticated() &&
                              request.auth.uid in get(/databases/$(database)/documents/groups/$(groupId)).data.memberIds;
      }

      match /payments/{paymentId} {
        allow read, write: if isAuthenticated() &&
                              request.auth.uid in get(/databases/$(database)/documents/groups/$(groupId)).data.memberIds;
      }
    }
  }
}
```

## 🚀 Next Steps

1. Configure Firebase project
2. Update `src/firebase.ts` with your config
3. Test the app with real Firebase backend
4. Implement real phone authentication
5. Add payment gateway integration

---

Need help? Check [Firebase Documentation](https://firebase.google.com/docs)
