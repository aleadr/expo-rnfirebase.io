# expo-rnfirebase.io

React Native Firebase Authentication implementation on Expo.

## Features

- **Email/Password Authentication**: Sign in or automatically create an account with email and password
- **Google Sign-In**: Sign in using Google account
- **Authentication State Management**: Persistent login state using Firebase Auth's `onAuthStateChanged`
- **Clean UI**: Simple and intuitive login interface with logout functionality

## Prerequisites

Before running this app, you need to set up Firebase:

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Email/Password authentication in Firebase Console:
   - Go to Authentication > Sign-in method
   - Enable "Email/Password"
3. Enable Google Sign-In in Firebase Console:
   - Go to Authentication > Sign-in method
   - Enable "Google"
   - Note down the Web Client ID

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase

#### For iOS:
- Download `GoogleService-Info.plist` from Firebase Console
- Place it in the `ios/` directory

#### For Android:
- Download `google-services.json` from Firebase Console
- Place it in the `android/app/` directory

### 3. Configure Google Sign-In

In `App.js`, replace the placeholder Web Client ID:

```javascript
GoogleSignin.configure({
  webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com', // Replace with your Web Client ID
});
```

You can find your Web Client ID in:
- Firebase Console > Project Settings > General > Your apps > Web app
- Or Google Cloud Console > APIs & Credentials > OAuth 2.0 Client IDs

### 4. Run the App

```bash
# Start Expo development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run on Web (limited Firebase features)
npm run web
```

## Usage

### Email/Password Login
1. Enter your email and password
2. Click "Sign In with Email"
3. If account doesn't exist, it will be created automatically

### Google Sign-In
1. Click "Sign In with Google"
2. Select your Google account
3. Grant permissions

### Logout
1. When logged in, click the "Logout" button
2. You'll be returned to the login screen

## Project Structure

```
expo-rnfirebase.io/
├── App.js              # Main application with authentication logic
├── package.json        # Dependencies and scripts
├── app.json           # Expo configuration
└── assets/            # App icons and images
```

## Technologies Used

- **Expo**: Development platform for React Native
- **React Native**: Mobile app framework
- **@react-native-firebase/app**: Firebase core SDK
- **@react-native-firebase/auth**: Firebase Authentication
- **@react-native-google-signin/google-signin**: Google Sign-In for React Native

## Important Notes

- This is an Expo project written in ES6
- Firebase configuration files are required for production builds
- For development, you can use Expo Go app, but native Firebase features require custom development builds
- Google Sign-In requires proper SHA-1/SHA-256 certificate fingerprints configured in Firebase Console for Android

## License

See LICENSE file for details.
