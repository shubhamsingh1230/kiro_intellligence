# KIRO | Precision Engineering Intelligence

KIRO is a premium, enterprise-grade 3D printing failure prediction and fleet optimization platform. It leverages generative AI to analyze machine telemetry and provide real-time corrective parameters for additive manufacturing.

## ✨ Features

- **Inference Engine:** Real-time analysis of printer telemetry (Bambu Lab, Voron, Prusa, etc.).
- **Bento-Grid Dashboard:** High-fidelity visualization of fleet health and yield recovery metrics.
- **Predictive Analytics:** Failure classification and confidence-calibrated adjustments.
- **Premium UI:** Handcrafted glassmorphism design inspired by Linear and Stripe.
- **Framer Motion:** Fluid transitions and micro-interactions for a professional SaaS feel.
- **Command Palette:** Power-user navigation via `⌘K` or `Ctrl+K`.

## 🛠 Tech Stack

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Shadcn UI
- **AI/ML:** [Google Genkit](https://github.com/firebase/genkit) (Gemini 2.5 Flash)
- **Database:** Firebase Firestore
- **Auth:** Firebase Authentication

## 🚀 Deployment Guide (Free Tier)

To publish this project for free using **Firebase App Hosting**:

### 1. Push to GitHub
Ensure your code is committed and pushed to a GitHub repository.
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### 2. Connect to Firebase
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Click **Add Project** and follow the prompts.
3. In the left sidebar, click **Build** > **App Hosting**.
4. Click **Get Started** and connect your GitHub account.
5. Select your repository and the `main` branch.

### 3. Configure Environment Variables
1. During the App Hosting setup (or after in the dashboard settings), add your API Key.
2. Under **Environment Variables**, add:
   - Key: `GOOGLE_GENAI_API_KEY`
   - Value: `[Your Gemini API Key]`
3. For security, Firebase will prompt you to create a "Secret" for this key. Select "Create Secret".

### 4. Rollout
Firebase will automatically build and deploy your app. Once finished, you will receive a public `.web.app` or `.firebaseapp.com` URL.

## 📄 License

© 2024 Precision Systems. Internal Use Only.
