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

## 🚀 Beginner's Guide: How to Push to GitHub

If you've never used GitHub before, follow these exact steps to get your code online:

### 1. Create a GitHub Account
Go to [GitHub.com](https://github.com/) and sign up for a free account.

### 2. Create a New Repository
1. Once logged in, click the **+** icon in the top right and select **New repository**.
2. Give it a name (e.g., `kiro-print-intelligence`).
3. Keep it **Public** (or Private if you prefer).
4. **Do NOT** check "Initialize this repository with a README" (we already have one!).
5. Click **Create repository**.

### 3. Connect your code (In Firebase Studio Terminal)
Open the terminal in this environment and run these commands one by one:

```bash
# Initialize the git folder
git init

# Add all your files to the "staging area"
git add .

# Create your first "save point" (commit)
git commit -m "initial commit: kiro platform launch"

# Rename your main branch to 'main'
git branch -M main

# Link your local code to your GitHub repo 
# (Replace YOUR_USERNAME and YOUR_REPO_NAME with your actual details)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Finally, push your code to the cloud!
git push -u origin main
```

## 💻 Local Development (VS Code)

To view and edit this project on your local machine:

### 1. Clone the Repository
Open your terminal on your computer and run:
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
Create a `.env.local` file in the root directory and add your API key:
```env
GOOGLE_GENAI_API_KEY=your_gemini_api_key_here
```

### 4. Start Development Server
```bash
npm run dev
```
Your app will be running at `http://localhost:3000`.

## 🌐 Deployment Guide (Free Tier)

To publish this project for free using **Firebase App Hosting**:

1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Create a Project and go to **Build > App Hosting**.
3. Connect your GitHub account and select your repository.
4. **Crucial:** Under "Environment Variables", add `GOOGLE_GENAI_API_KEY` as a **Secret**.

## 📄 License

© 2024 Precision Systems. Internal Use Only.
