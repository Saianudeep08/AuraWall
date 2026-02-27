# AuraWall | Premium AI Wallpapers

Elevate your digital canvas with AuraWall's high-quality AI generated wallpapers.

## Prototype Accounts

For testing the different role-based views, you can use the following credentials:

### 1. Admin Account (Access to Aura Studio)
- **Email**: `admin@gmail.com`
- **Password**: `123456`

### 2. Standard User Account (Gallery Access Only)
- **Email**: `user@gmail.com`
- **Password**: `123456`

## Setup & Role Management

1. **Automatic Roles**:
   - Sign up with `admin@gmail.com` to automatically receive the **admin** role.
   - Any other email (including `user@gmail.com`) will default to the **user** role.
   
2. **Manual Promotion**:
   - To change roles manually, navigate to your **Firebase Console**.
   - Go to **Firestore Database** -> **users** collection.
   - Locate the user document and update the `role` field to `"admin"` or `"user"`.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + ShadCN UI
- **Backend**: Firebase (Auth & Firestore)
- **AI**: Genkit (Gemini 3.1 Flash for Text Refinement)
