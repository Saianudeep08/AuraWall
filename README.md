# AuraWall | Premium AI Wallpapers

Elevate your digital canvas with AuraWall's high-quality AI generated wallpapers.

## Admin Setup Instructions

To access the **Aura Studio** (the manual upload and AI refinement suite), you must elevate your user account to an `admin` role:

1. **Sign Up**: Register a new account via the app's Login page.
2. **Database Elevation**: 
   - Go to your **Firebase Console**.
   - Navigate to **Firestore Database** -> **users** collection.
   - Find your user document and change the `role` property from `"user"` to `"admin"`.
3. **Studio Access**: After updating your role, refresh the app. The **Studio** link will appear in the navigation bar.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + ShadCN UI
- **Backend**: Firebase (Auth & Firestore)
- **AI**: Genkit (Gemini 3.1 Flash for Text Refinement)
