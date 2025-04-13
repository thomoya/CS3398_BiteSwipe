# Bite Swipe Deployment Guide

This guide will help you deploy the Bite Swipe application to Firebase.

## Prerequisites

1. Node.js and npm installed
2. Firebase CLI installed (`npm install -g firebase-tools`)
3. Firebase account with a project set up
4. Firebase project initialized in your local environment

## Environment Setup

1. Make sure your `.env` file is properly configured with all required Firebase credentials:

```
REACT_APP_FIREBASE_API_KEY=your-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
REACT_APP_FIREBASE_APP_ID=your-app-id
REACT_APP_FIREBASE_MEASUREMENT_ID=your-measurement-id
REACT_APP_ENV=production
```

## Deployment Steps

### 1. Build and Deploy the App

```bash
# Login to Firebase (if not already logged in)
firebase login

# Build and deploy everything
npm run deploy
```

This command will:
- Build the React app with production settings
- Deploy the app to Firebase hosting
- Deploy Firestore security rules

### 2. Deploy Individual Components

If you need to deploy only specific parts of the application:

```bash
# Deploy only the hosting (frontend)
npm run deploy:hosting

# Deploy only Firestore rules and indexes
npm run deploy:firestore

# Deploy only Firestore security rules
npm run deploy:rules
```

## Checking Your Deployment

After deployment is complete, you can access your live application at:
- https://[your-project-id].web.app
- https://[your-project-id].firebaseapp.com

## Security Checklist

Before and after deploying, verify the following:

1. **API Keys**: Environment variables are properly set in the Firebase project.
2. **Firestore Rules**: Make sure the security rules are properly configured to protect user data.
3. **Authentication**: Test that user authentication is working correctly in the production environment.
4. **Performance**: Check that the app loads correctly and performs well in production.

## Troubleshooting

If you encounter issues:

1. Check Firebase console for any error messages
2. Run `firebase deploy --debug` for detailed deployment logs
3. Check `firebase.json` for correct configuration
4. Verify that all environment variables are properly set 