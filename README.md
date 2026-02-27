# AuraWall | Premium AI Wallpapers

Elevate your digital canvas with AuraWall's high-quality AI generated wallpapers.

## Admin Setup Instructions

To access the **Aura Studio** (the manual upload and AI refinement suite), you can use the default prototype admin account:

1. **Default Admin Account**:
   - **Email**: `admin@gmail.com`
   - **Password**: `123456`
   
2. **Setup**:
   - Go to the **Login** page.
   - Switch to the **Sign Up** tab.
   - Enter `admin@gmail.com` and `123456`.
   - The app is configured to automatically assign the `admin` role to this specific email upon creation.

3. **Manual Promotion (Optional)**:
   - For other accounts, navigate to your **Firebase Console**.
   - Go to **Firestore Database** -> **users** collection.
   - Find your user document and change the `role` property to `"admin"`.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + ShadCN UI
- **Backend**: Firebase (Auth & Firestore)
- **AI**: Genkit (Gemini 3.1 Flash for Text Refinement)
