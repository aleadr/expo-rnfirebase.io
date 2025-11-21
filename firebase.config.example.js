// Example Firebase Configuration
// This file shows what configuration is needed, but actual setup happens through Firebase config files

/*
 * FIREBASE CONFIGURATION NEEDED:
 * 
 * 1. For Android: google-services.json
 *    - Download from Firebase Console
 *    - Place in: android/app/google-services.json
 * 
 * 2. For iOS: GoogleService-Info.plist
 *    - Download from Firebase Console
 *    - Place in: ios/GoogleService-Info.plist
 * 
 * 3. For Google Sign-In: Web Client ID
 *    - Found in Firebase Console > Authentication > Sign-in method > Google
 *    - Update in App.js:
 *      GoogleSignin.configure({
 *        webClientId: 'YOUR_ACTUAL_WEB_CLIENT_ID.apps.googleusercontent.com',
 *      });
 */

// Example structure of what's in google-services.json (DO NOT commit actual values):
const exampleGoogleServicesJson = {
  "project_info": {
    "project_number": "123456789012",
    "project_id": "your-project-id",
    "storage_bucket": "your-project-id.appspot.com"
  },
  "client": [
    {
      "client_info": {
        "mobilesdk_app_id": "1:123456789012:android:abcdef1234567890",
        "android_client_info": {
          "package_name": "com.yourcompany.exporrnfirebase"
        }
      },
      "oauth_client": [
        {
          "client_id": "123456789012-abcdefghijklmnopqrstuvwxyz123456.apps.googleusercontent.com",
          "client_type": 3
        }
      ],
      "api_key": [
        {
          "current_key": "AIzaSyABC-1234567890abcdefghijklmnop"
        }
      ],
      "services": {
        "appinvite_service": {
          "other_platform_oauth_client": [
            {
              "client_id": "123456789012-abcdefghijklmnopqrstuvwxyz123456.apps.googleusercontent.com",
              "client_type": 3
            }
          ]
        }
      }
    }
  ],
  "configuration_version": "1"
};

// The Web Client ID you need for Google Sign-In can be found in:
// - Firebase Console > Project Settings > General > Your apps
// - It typically looks like: "123456789012-abcdefghijklmnopqrstuvwxyz123456.apps.googleusercontent.com"

export default {
  // This is just an example to show the structure
  // Actual configuration is loaded from native config files
};
