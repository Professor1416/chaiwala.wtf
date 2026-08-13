# ☕ Sharma Ji Ki Tapri (Sharma Ji's Tea Stall)

> **A Nostalgic 90s Indian Street Tapri Experience & Retro Radio Companion**  
> *Sip cutting chai, crunch Parle-G biscuits, enjoy ambient rain & tapri sounds, and listen to timeless 90s Hindi cassettes.*

---

## 🌟 Overview

**Sharma Ji Ki Tapri** brings the comforting, nostalgic atmosphere of a traditional Indian roadside tea stall directly to your screen. Step into a rainy evening at *Sharma Ji's* corner stall with glowing incandescent bulbs, sizzling hot kadhai chai, Parle-G biscuits, and a 90s cassette player streaming classic retro melodies.

---

## ✨ Features

- ☕ **Interactive Tapri View**: Order a piping-hot *Cutting Chai*, hear the pour and sip, and enjoy a warm biscuit.
- 📻 **90s Cassette Transistor Radio**: Stream a 200+ curated playlist of retro 90s Hindi classics and lo-fi tunes with randomized playlist start on every refresh.
- 🍪 **Parle-G Biscuit Playhead**: Interactive audio seeker bar with a custom embossed Parle-G cookie playhead and drag-to-seek functionality.
- 🌧️ **Ambient Tapri Sound Mixer**: Mix real-time background sounds including monsoon rain, stove sizzle, ambient chatter, distant street horns, and cassette tape hiss.
- 🟢 **Live Active Chai Lovers Counter**: Real-time counter showing fellow tea lovers hanging out at the tapri.
- 💡 **Incandescent Bulb Atmosphere**: Custom GSAP warm light flickers reacting to authentic street stall vibes.
- ⌨️ **Quick Keyboard Hotkeys**:
  - `Space` — Play / Pause Music
  - `C` — Sip Cutting Chai
  - `R` — Change Transistor Track (Radio Static)
  - `B` — Crunch Parle-G Biscuit

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [GSAP](https://gsap.com/) & [Framer Motion / Motion](https://motion.dev/)
- **Audio Engine**: Custom Web Audio API Synthesizer & Howler.js
- **Media Streaming**: YouTube IFrame Player API
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (v18 or higher) and **npm** installed on your machine.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/sharma-ji-ki-tapri.git
   cd sharma-ji-ki-tapri
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`.

---

## 📁 Project Structure

```
├── public/              # Static assets & audio files
├── src/
│   ├── components/      # UI Components (YouTubePlayer, GlassMusicPlayer, AmbientMixer, etc.)
│   ├── utils/           # Web Audio API Synthesizer & Sound FX Engine
│   ├── App.tsx          # Main Tapri State & Perspective Scene Controller
│   └── main.tsx         # Application Entrypoint
├── package.json         # Project Dependencies
└── README.md            # Documentation
```

---

## 👤 Author & Acknowledgments

Created with ❤️ by **Prashant Dasnur**

- **GitHub**: [@prashantdasnur](https://github.com/prashantdasnur11)
- Dedicated to every chai lover who misses 90s cassette radios and hot cutting chai on rainy evenings.
