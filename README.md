# KIRO | Precision Engineering Intelligence

KIRO is a premium, enterprise-grade 3D printing failure prediction and fleet optimization platform. It leverages generative AI to analyze machine telemetry and provide real-time corrective parameters for additive manufacturing.

## ✨ Features

- **Inference Engine:** Real-time analysis of printer telemetry (Bambu Lab, Voron, Prusa, etc.).
- **Bento-Grid Dashboard:** High-fidelity visualization of fleet health and yield recovery metrics.
- **Predictive Analytics:** Failure classification and confidence-calibrated adjustments.
- **Premium UI:** Handcrafted glassmorphism design inspired by Linear and Stripe.
- **Framer Motion:** Fluid transitions and micro-interactions for a professional SaaS feel.

## 🛠 Tech Stack

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Shadcn UI
- **AI/ML:** [Google Genkit](https://github.com/firebase/genkit) (Gemini 2.5 Flash)
- **Database:** Firebase Firestore (Configured for history & analytics)
- **Auth:** Firebase Authentication
- **Animations:** Framer Motion
- **Charts:** Recharts

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 20+
- A Google Gemini API Key

### 2. Installation
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root and add your keys:
```env
GOOGLE_GENAI_API_KEY=your_gemini_api_key_here
# Firebase configuration (if using production services)
```

### 4. Development
```bash
npm run dev
```
Open [http://localhost:9002](http://localhost:9002) to see the result.

## 📁 Project Structure

- `src/app`: Next.js App Router pages and layouts.
- `src/ai`: Genkit flows and AI prompt definitions.
- `src/components`: Reusable Shadcn and premium UI components.
- `src/firebase`: Firebase client initialization and custom hooks.

## 📄 License

© 2024 Precision Systems. Internal Use Only.
