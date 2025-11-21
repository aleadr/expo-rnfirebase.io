# Firebase Setup Guide

This guide will help you set up Firebase Authentication for this Expo app.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Follow the setup wizard to create your project

## Step 2: Add Your App to Firebase

### For Android:
1. In Firebase Console, click the Android icon to add an Android app
2. Register your app with package name (e.g., `com.yourcompany.exporrnfirebase`)
3. Download the `google-services.json` file
4. Place it in `android/app/` directory

### For iOS:
1. In Firebase Console, click the iOS icon to add an iOS app
2. Register your app with bundle ID (e.g., `com.yourcompany.exporrnfirebase`)
3. Download the `GoogleService-Info.plist` file
4. Place it in `ios/` directory

### For Web (Optional):
1. Click the Web icon to add a Web app
2. Copy the Firebase configuration
3. Note the Web Client ID (you'll need this for Google Sign-In)

## Step 3: Enable Authentication Methods

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password**:
   - Click on "Email/Password"
   - Toggle "Enable"
   - Click "Save"
3. Enable **Google**:
   - Click on "Google"
   - Toggle "Enable"
   - Select a support email
   - Click "Save"
   - **Important**: Copy the **Web Client ID** shown here

## Step 4: Configure Google Sign-In in Your App

1. Open `App.js`
2. Find the `GoogleSignin.configure()` section:
   ```javascript
   GoogleSignin.configure({
     webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
   });
   ```
3. Replace `'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com'` with your actual Web Client ID from Step 3

## Step 5: Android Configuration (For Google Sign-In)

1. Get your SHA-1 certificate fingerprint:
   ```bash
   # For debug build
   keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android
   ```
2. In Firebase Console, go to **Project Settings** > **Your apps** > **Android app**
3. Click "Add fingerprint" and paste your SHA-1
4. Also add SHA-256 if available

## Step 6: Update app.json (Optional)

Update the package name and bundle identifier in `app.json`:

```json
{
  "expo": {
    "android": {
      "package": "com.yourcompany.exporrnfirebase"
    },
    "ios": {
      "bundleIdentifier": "com.yourcompany.exporrnfirebase"
    }
  }
}
```

## Step 7: Build and Test

### For Expo Go (Limited Support):
```bash
npm start
```
Note: Firebase native modules may not work fully in Expo Go. You'll need a custom development build.

### For Custom Development Build:
```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build for Android
eas build --platform android --profile development

# Build for iOS (macOS only)
eas build --platform ios --profile development
```

## Troubleshooting

### Google Sign-In Error: "DEVELOPER_ERROR"
- Make sure you've added the correct SHA-1 fingerprint to Firebase Console
- Verify the Web Client ID is correct in `App.js`
- Ensure Google Sign-In is enabled in Firebase Console

### Email/Password Sign-In Not Working
- Check that Email/Password is enabled in Firebase Authentication settings
- Verify your Firebase configuration files are in the correct locations

### Module Not Found Errors
- Run `npm install` to ensure all dependencies are installed
- For custom development builds, rebuild the app after adding Firebase config files

## Additional Resources

- [React Native Firebase Documentation](https://rnfirebase.io/)
- [Google Sign-In Setup Guide](https://rnfirebase.io/auth/social-auth)
- [Expo Development Builds](https://docs.expo.dev/develop/development-builds/introduction/)
