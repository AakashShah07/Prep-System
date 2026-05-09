<p align="center">
  <img src="AppLogo.png" width="180" alt="PrepSystem Logo" />
</p>

<h1 align="center">PrepSystem</h1>

<p align="center">
  <strong>Solo Leveling Themed 14-Day Exam Prep Tracker</strong><br/>
  <em>A gamified React Native Expo app for Infosys Round 2 preparation</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Expo-54-blue?style=flat-square" />
  <img src="https://img.shields.io/badge/React_Native-0.81-61dafb?style=flat-square" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178c6?style=flat-square" />
  <img src="https://img.shields.io/badge/Theme-Solo_Leveling-7c3aed?style=flat-square" />
</p>

---

## About

PrepSystem transforms your 14-day Infosys Round 2 exam preparation into a Solo Leveling RPG experience. Complete daily quests, defeat bosses (mock tests), level up your hunter rank from E to S, and track your stats across 5 skill areas.

### Features

- **Hunter Rank System** — Progress from E-Rank to S-Rank as you level up
- **Daily Quests** — 14 days of structured study tasks covering Coding, Aptitude, Reasoning, CS Fundamentals
- **Boss Fights** — Mock tests on Days 9, 12, and 14 with dramatic boss intros (Igris, Beru, The Monarch)
- **XP & Leveling** — Earn XP for completing sub-quests, level up with animated overlays
- **5 Stats Radar Chart** — Coding, Aptitude, Reasoning, CS Fundamentals, Communication
- **HP/MP Bars** — Energy and motivation tracking
- **12 Achievements** — Unlock badges like "Shadow Monarch's Discipline" and "Code Sovereign"
- **Streak Tracking** — Daily check-in streaks with bonuses
- **Countdown Timer** — Built-in timer for timed practice sessions
- **Sound Effects** — System beeps, quest complete chimes, boss intro rumbles
- **Haptic Feedback** — Tactile response on interactions
- **Persistent Progress** — All data saved locally via AsyncStorage
- **Solo Leveling UI** — Dark theme, glowing neon borders, corner accents, Orbitron/Rajdhani fonts, glitch text animations

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React Native + Expo SDK 54 | Cross-platform mobile framework |
| TypeScript | Type safety |
| expo-router | File-based navigation |
| react-native-reanimated | High-performance animations |
| expo-linear-gradient | Neon gradient effects |
| expo-haptics | Tactile feedback |
| expo-av | Sound effects |
| react-native-svg | Radar chart |
| Zustand + AsyncStorage | State management + persistence |
| Orbitron / Rajdhani | Custom Solo Leveling-style fonts |

---

## Project Structure

```
PrepSystem/
├── app/                          # Screens (expo-router)
│   ├── index.tsx                 # Splash screen
│   ├── _layout.tsx               # Root layout
│   ├── (tabs)/                   # Tab navigator
│   │   ├── profile.tsx           # Hunter status (home)
│   │   ├── quests.tsx            # Quest board
│   │   ├── stats.tsx             # Stats radar chart
│   │   ├── inventory.tsx         # Achievements
│   │   └── settings.tsx          # Settings
│   ├── quest/[day].tsx           # Quest detail
│   └── boss/[day].tsx            # Boss fight
├── src/
│   ├── constants/                # Theme, quest data, ranks, achievements
│   ├── store/                    # Zustand game store
│   ├── components/               # UI primitives, animations, profile, quests
│   ├── hooks/                    # useSound, useCountdown
│   ├── utils/                    # XP, rank, dates, responsive scaling
│   └── types/                    # TypeScript interfaces
└── assets/                       # Fonts, sounds, images
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** or **yarn**
- **Expo Go** app on your phone (for development)
- **EAS CLI** (for building APK): `npm install -g eas-cli`

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/PrepSystem.git
cd PrepSystem

# Install dependencies
npm install --legacy-peer-deps

# Start the development server
npx expo start --clear
```

### Running on Device

1. Install **Expo Go** from Google Play Store / App Store
2. Run `npx expo start`
3. Scan the QR code with Expo Go

---

## Building APK

### Using EAS Build (Cloud)

```bash
# Login to Expo
eas login

# Initialize project (first time only)
eas init

# Build APK
eas build --platform android --profile preview
```

### Download APK

After build completes, download with:

```bash
eas build:download --id <BUILD_ID>
```

Or open the build URL on your Android device to install directly.

---

## Game System

### XP & Leveling

| Action | XP Earned |
|---|---|
| Complete sub-quest | +25 XP |
| Complete full quest | +100-500 XP (varies) |
| Boss fight completion | +300-500 XP |
| Streak bonus | +10% per consecutive day |

**Level formula:** Level N requires N x 150 XP

### Hunter Ranks

| Rank | Level Range | Color |
|---|---|---|
| E | 1 - 3 | Gray |
| D | 4 - 6 | Green |
| C | 7 - 9 | Blue |
| B | 10 - 12 | Purple |
| A | 13 - 15 | Orange |
| S | 16+ | Gold |

### 14-Day Quest Schedule

| Day | Focus | Type |
|---|---|---|
| 1 | Percentages & Averages | Quant |
| 2 | DI & Logical Puzzles | Reasoning |
| 3 | Arrays & Sliding Window | Coding |
| 4 | Trees & Graphs: BFS/DFS | Coding |
| 5 | DP & Greedy | Coding |
| 6 | OOP & Java | Core CS |
| 7 | DBMS & SQL | Core CS |
| 8 | OS & Networking | Core CS |
| 9 | **BOSS: Mock Test 1** (Igris) | Mock Test |
| 10 | Error Analysis & Recovery | Revision |
| 11 | Mixed DSA Assault | Coding |
| 12 | **BOSS: Mock Test 2** (Beru) | Mock Test |
| 13 | Final Revision: Cheat Sheets | Revision |
| 14 | **FINAL BOSS: Mock Test 3** (Monarch) | Mock Test |

---

## Screenshots

> Launch the app to experience the Solo Leveling system interface with glitch text splash screen, glowing panels, animated rank badges, boss fight intros, and level-up overlays.

---

## License

This project is for personal educational use.

---

<p align="center">
  <em>"I alone level up."</em><br/>
  <strong>— Sung Jin-Woo</strong>
</p>
