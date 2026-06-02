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

## 💻 Local Development (VS Code)

To view and edit this project on your local machine using VS Code:

### 1. Push to GitHub
If you haven't already, push your code from the Firebase Studio environment to a GitHub repository.

### 2. Clone the Repository
Open your terminal or VS Code and run:
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment
Create a `.env.local` file in the root directory and add your API key:
```env
GOOGLE_GENAI_API_KEY=your_gemini_api_key_here
```

### 5. Start Development Server
```bash
npm run dev
```
Your app will be running at `http://localhost:3000`.

## 🚀 Deployment Guide (Free Tier)

To publish this project for free using **Firebase App Hosting**:

### 1. Connect to Firebase
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Click **Add Project** and follow the prompts.
3. In the left sidebar, click **Build** > **App Hosting**.
4. Click **Get Started** and connect your GitHub account.

### 2. Configure Environment Variables
1. Under **Environment Variables** in the App Hosting dashboard, add:
   - Key: `GOOGLE_GENAI_API_KEY`
   - Value: `[Your Gemini API Key]`
2. Select **"Create Secret"** for enhanced security.

## 📄 License

© 2024 Precision Systems. Internal Use Only.
