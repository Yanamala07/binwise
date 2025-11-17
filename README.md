#  BinWise

> AI-powered waste classification that actually makes sense. Point, shoot, sort.

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![PWA](https://img.shields.io/badge/PWA-Enabled-5A0FC8)](https://web.dev/progressive-web-apps/)

##  What is this?

Ever stood in front of three bins wondering where that yogurt cup goes? Yeah, me too.

BinWise is a Progressive Web App that uses computer vision to classify waste items into **Recycling**, **Compost**, or **Trash**. No more guessing, no more contaminating recycling batches, no more existential crises over a pizza box.

##  Features

### Core Functionality
- **Real-time Camera Classification** - Use your webcam/phone camera to scan items
- **Smart Image Recognition** - Powered by Hugging Face's vision models
- **Three-Way Sorting** - Recycling, Compost, or Trash with confidence scores
- **Local History Tracking** - See what you've scanned and your environmental impact
- **Dark Mode Only** - Because who sorts trash in bright light?

### Technical Highlights
- **Progressive Web App** - Install on any device, works offline
- **Zero Server Costs** - Runs entirely client-side except ML inference
- **Privacy First** - No tracking, no analytics, no data collection
- **Responsive Design** - Desktop webcam, mobile camera, gallery uploads
- **TypeScript** - Fully typed for maintainability

##  Quick Start

### Prerequisites

```
node -v  # Should be v20+ or v22+
npm -v   # Should be v9+ or v10+
```

### Installation

```
# Clone the repo
git clone https://github.com/rajanarahul93/binwise.git
cd binwise

# Install dependencies
npm install
```

### Get Your API Key

1. Go to [Hugging Face](https://huggingface.co/settings/tokens)
2. Create a new token (Read access is enough)
3. Add to `.env`:

```
VITE_HF_TOKEN=hf_your_token_here
```

### Run Development Server

```
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)


## Testing

```
# Run all tests
npm test

# Run tests once (CI mode)
npm run test:run

# Generate coverage report
npm run test:coverage
```

**Test coverage:**
- Label mapping logic (13 tests)
- Image validation (7 tests)
- Total: 20 tests, 100% pass rate


##  Tech Stack

| Category | Technology | Why? |
|----------|-----------|------|
| **Frontend** | React  | Familiar, fast, component-based |
| **Build Tool** | Vite | Lightning fast HMR, modern |
| **Language** | TypeScript  | Type safety, better DX |
| **Styling** | Tailwind CSS v4 | Utility-first, no CSS files |
| **AI/ML** | Hugging Face Inference API | Pre-trained models, no training needed |
| **PWA** | vite-plugin-pwa + Workbox | Offline support, installable |
| **Testing** | Vitest + React Testing Library | Fast, modern, Vite-native |

##  Privacy & Security

### What We Collect
- **Nothing.** Zero. Nada. Zilch.

### What Happens to Images
1. You take/upload a photo
2. It's sent to Hugging Face API for classification
3. Result comes back
4. Image stored **locally** in your browser (optional history)
5. No server storage, no cloud backup, no tracking

### API Token Security
-  **Development**: Token in `.env` (gitignored)
-  **Production**: Token exposed in client bundle (VITE_ prefix)
-  **Best Practice**: Use serverless function to proxy API calls
-  **Current**: Free tier rate limits, acceptable for demo

##  Contributing

Found a bug? Want to add a feature? PRs welcome!

### Development Workflow

```
# 1. Fork the repo
# 2. Create a feature branch
git checkout -b feature/amazing-thing

# 3. Make your changes
# 4. Run tests
npm run test:run

# 5. Commit with meaningful message
git commit -m "Add: amazing thing that does X"

# 6. Push and create PR
git push origin feature/amazing-thing
```

### Commit Convention

- `Add:` new feature
- `Fix:` bug fix
- `Update:` modify existing feature
- `Remove:` delete code/feature
- `Docs:` documentation only