# Quick Start Guide

## Prerequisites
- Node.js installed
- Firebase project created
- Google Sign-In configured in Firebase Console

## Installation

```bash
npm install
```

## Configuration

1. **Get your Web Client ID** from Firebase Console:
   - Go to Authentication > Sign-in method > Google
   - Copy the Web Client ID

2. **Update App.js** (line 20):
   ```javascript
   GoogleSignin.configure({
     webClientId: 'YOUR_ACTUAL_WEB_CLIENT_ID.apps.googleusercontent.com',
   });
   ```

3. **Add Firebase config files** (for native builds):
   - Android: `android/app/google-services.json`
   - iOS: `ios/GoogleService-Info.plist`

## Running the App

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run on web
npm run web
```

## Features

### Login Screen (when not authenticated)
- Email input field
- Password input field
- "Sign In with Email" button
- "Sign In with Google" button

### Authenticated Screen (when logged in)
- Shows "Logged In" text
- Displays user email
- "Logout" button

## How It Works

1. **App starts** → Checks authentication state with `onAuthStateChanged`
2. **Not logged in** → Shows login screen with email and Google options
3. **User signs in** → Firebase authenticates and updates state
4. **Logged in** → Shows authenticated screen with logout option
5. **User logs out** → Returns to login screen

## Authentication Flow

### Email/Password Authentication
```
User enters email/password 
  → Validates input (email format, password length)
  → Attempts sign in with Firebase
  → If user not found: Creates new account automatically
  → Shows success/error message
  → Updates app state
```

### Google Sign-In Authentication
```
User taps Google button
  → Checks Google Play Services
  → Opens Google Sign-In dialog
  → User selects account
  → Gets ID token
  → Authenticates with Firebase
  → Updates app state
```

## Important Notes

- Email must be valid format
- Password must be at least 6 characters
- First-time users are automatically registered when signing in with email
- Google Sign-In requires proper Firebase configuration
- For production, add SHA-1 fingerprint to Firebase Console (Android)

## Troubleshooting

### "DEVELOPER_ERROR" on Google Sign-In
- Check Web Client ID is correct in App.js
- Add SHA-1 fingerprint in Firebase Console (Android)
- Verify Google Sign-In is enabled in Firebase Authentication

### "Module not found" errors
- Run `npm install`
- For custom builds, rebuild after adding Firebase config files

### Email sign-in not working
- Verify Email/Password is enabled in Firebase Console
- Check Firebase config files are in correct locations

## File Structure

```
expo-rnfirebase.io/
├── App.js                      # Main app component with auth logic
├── package.json                # Dependencies
├── app.json                    # Expo configuration
├── README.md                   # Project overview
├── SETUP.md                    # Detailed setup instructions
├── QUICKSTART.md              # This file
├── firebase.config.example.js  # Example Firebase config
└── .gitignore                 # Git ignore rules
```

## Support

For detailed setup instructions, see [SETUP.md](SETUP.md).
For project information, see [README.md](README.md).
