# **App Name**: AuraWall

## Core Features:

- Featured Wallpaper Gallery: Display a curated selection of 'featured' wallpapers on the main page, showcasing high-quality and popular options.
- Categorized Wallpaper Browsing: Enable users to browse wallpapers categorized by 'deviceType' (Mobile/PC) and filter by 'format' (Lively/Normal) on dedicated pages, using Firestore queries.
- Direct Wallpaper Download: Provide a direct download link for users to save wallpaper images stored in Firebase Storage.
- Admin Studio for Content Management: A protected '/studio' route allowing authenticated administrators to upload, manage, and mark wallpapers as 'featured' in Firestore.
- AI-Powered Wallpaper Generation Tool: Within the Admin Studio, an integrated tool that uses a Firebase Cloud Function (Python) to call the Gemini API and generate new images, directly saving them to Firebase Storage.
- Firebase Storage for Assets: Securely store all wallpaper image files in Firebase Storage with appropriate read/write access controls.
- User Authentication and Authorization: Implement Firebase Authentication to distinguish between 'admin' and 'user' roles, applying robust Firestore and Storage security rules; specifically, allowing all authenticated users to read from Storage but restricting write access solely to the admin role via email verification.

## Style Guidelines:

- Color scheme: Dark. A sophisticated and digital dark aesthetic creates a perfect canvas for vibrant wallpapers. Primary color: Deep Violet (#5454AB). This evokes a sense of modern elegance and a subtle 'aura'. Background color: Dark Blue-Gray (#1B1D24). This provides a visually harmonious and deeply saturated backdrop.
- Accent color: Vibrant Blue (#5993FC). This hue, analogous to the primary, is chosen for interactive elements and highlights, ensuring clear visibility and a contemporary feel against the dark scheme.
- Headlines: 'Space Grotesk' (sans-serif) for a modern, slightly tech-inspired, clean look. Body text: 'Inter' (sans-serif) for high readability and a neutral, professional appearance, ensuring clear communication of details.
- Utilize sleek, minimalist line icons that align with the app's modern digital aesthetic. Icons for device types (mobile/PC), download, and admin actions should be instantly recognizable and understated.
- Implement a clean, responsive grid-based layout for displaying wallpapers, prioritizing the visual impact of each image. Maximize screen real estate for content, ensuring a seamless experience across desktop and mobile devices.
- Incorporate subtle, elegant animations such as fade-ins for loaded content and gentle hover effects on wallpaper thumbnails, enhancing user interaction without distracting from the visuals.