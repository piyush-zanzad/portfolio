#  macOS Portfolio — Piyush Zanzad

An interactive, responsive macOS Sonoma & Sequoia inspired developer portfolio built with **React**, **Three.js**, **Tailwind CSS**, and **Framer Motion**.

---

## 🌟 Key Features

- ** Boot Screen & F11 Fullscreen Preloader**: Immersive boot sequence with progress bar and seamless fullscreen transition.
- **Dock & Fish-Eye Magnification**: Smooth physics-based magnification dock with custom icons and active running dots.
- **Dynamic Desktop**: Parallax wallpaper support with Dark Mode, Sequoia, Sonoma, and Ventura wallpapers.
- **Finder — About Me**: Multi-tab profile card with educational timeline, interests, passions (*Cooking & Gaming*), and technical skill badges.
- **Finder — Applications & Projects**: Interactive showcase including 3D Rubik's Cube Solver, Scalp AI Analyzer, Macros Tracker, and Tic Tac Toe AI Arena.
- **Photos — Library**: Visual showcase with full-screen QuickLook preview lightbox featuring non-cropping zoom (+ / -), reset, and keyboard navigation.
- **Safari Browser**: macOS Safari experience with address bar, Start Page, and active favorites (*3D Cube Solver*, *Runaway Button*, *LeetCode*).
- **Zsh Terminal**: Realistic interactive CLI with commands (`help`, `about`, `skills`, `projects`, `clear`).
- **Messages & GitHub Bot**: Direct email delivery via Web3Forms API and an interactive GitHub Bot for querying repository and tech stack data.
- **Preview — Resume**: Embedded 2-page PDF viewer with native download and print capabilities.
- **Spotlight Search & Launchpad**: Global shortcut search (`Cmd/Ctrl + K`) and full-screen application grid (`F4`).

---

## 🛠️ Built With

- **Core**: React 19, Vite, JavaScript (ES6+)
- **Styling**: Tailwind CSS v4
- **3D & Animation**: Three.js, React Three Fiber, React Three Drei, GSAP, Framer Motion
- **State Management**: Zustand
- **Icons & Extras**: Lucide React, Canvas Confetti

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/piyush-zanzad/macos-portfolio.git

# Navigate to project directory
cd macos-portfolio

# Install dependencies
npm install

# Start local development server
npm run dev
```

### Production Build

```bash
npm run build
```

---

## 🌐 Deployment

This project is fully static and production-ready for deployment to **Vercel**, **Netlify**, or **GitHub Pages**.

1. Connect your repository to [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
2. Set Build Command: `npm run build`
3. Set Output Directory: `dist`
4. Add Environment Variable: `VITE_WEB3FORMS_KEY` (optional for contact form).
