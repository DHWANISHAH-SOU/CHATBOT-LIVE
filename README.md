# Shatrunjay Enterprise — AI Chat Assistant

> All-in-One Industrial Supply Partner | Welding · Safety · Power Tools · Abrasives

A production-ready AI chatbot for [shatrunjayenterprise.com](https://shatrunjayenterprise.com), built with React + Vite, powered by Claude (Anthropic), and deployed on Vercel.

---

## Features

- Answers questions about products, pricing, location, timings, and brands
- Full knowledge of Toshweld welding machine specs & prices
- Redirects to WhatsApp (+91 94094 96366) when it can't answer
- Google Maps link for store location (Odhav, Ahmedabad)
- Supports English, Hindi, and Gujarati
- Dark mode compatible
- Serverless API proxy (API key never exposed to browser)

---

## Quick Deploy to Vercel

### 1. Push this repo to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/shatrunjay-chatbot.git
git push -u origin main
```

### 2. Import on Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Select your GitHub repository
3. Framework will auto-detect as **Vite**
4. Under **Environment Variables**, add:

| Name | Value |
|------|-------|
| `ANTHROPIC_API_KEY` | `sk-ant-xxxxxxxx` |

5. Click **Deploy** ✅

Your chatbot will be live at `https://shatrunjay-chatbot.vercel.app`

---

## Local Development

```bash
# Install dependencies
npm install

# Create your local env file
cp .env.example .env.local
# Then edit .env.local and add your real ANTHROPIC_API_KEY

# Run dev server (Vercel CLI handles the /api proxy locally)
npx vercel dev
```

> **Note:** Use `vercel dev` (not `npm run dev`) for local development so the `/api/chat` serverless function works correctly.

---

## Project Structure

```
shatrunjay-chatbot/
├── api/
│   └── chat.js          ← Vercel serverless function (API proxy)
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx          ← Main chatbot component
│   ├── main.jsx         ← React entry point
│   └── index.css        ← Global styles & CSS variables
├── .env.example         ← Template for environment variables
├── .gitignore
├── index.html
├── package.json
├── vercel.json          ← Vercel routing config
└── vite.config.js
```

---

## Getting Your Anthropic API Key

1. Visit [console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in
3. Go to **API Keys** → **Create Key**
4. Copy the key and add it to Vercel's Environment Variables

---

## Contact Info (embedded in bot)

| | |
|---|---|
| 📍 Address | Tirupati Aakruti Industrial Estate, Odhav, Ahmedabad – 382415 |
| 🕐 Hours | Mon–Sat: 9:30 AM – 7:00 PM · Sunday: Closed |
| 📞 General WhatsApp | +91 94094 96366 |
| 🔧 Welding WhatsApp | +91 98798 94191 |
| 📧 Email | shatrunjayenterprise@yahoo.com |
| 🗺️ Google Maps | [Open Maps](https://maps.google.com/?cid=6881951283111071198) |

---

© 2025 Shatrunjay Enterprise. All rights reserved.
