# 📅 Tidy — Your Local-First Daily Planner

<p align="center">
  <img src="assets/images/tidyIcon.png" alt="Tidy app icon" width="120" height="120" />
</p>

<p align="center">
  <b>A simple, local-first daily planner for your phone</b>
</p>

<p align="center">
  <a href="https://expo.dev"><img src="https://img.shields.io/badge/Expo-SDK%2058-black?style=for-the-badge&logo=expo" alt="Expo SDK 58"></a>
  <a href="https://reactnative.dev"><img src="https://img.shields.io/badge/React%20Native-0.88-blue?style=for-the-badge&logo=react" alt="React Native 0.88"></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-Strict-blue?style=for-the-badge&logo=typescript" alt="TypeScript Strict"></a>
  <img src="https://img.shields.io/badge/Platform-iOS%20%7C%20Android-green?style=for-the-badge" alt="iOS | Android">
  <img src="https://img.shields.io/badge/No%20Login%20%7C%20No%20Cloud%20%7C%20No%20AI-purple?style=for-the-badge" alt="Privacy First">
</p>

---

## 👋 What is Tidy?

Tidy is one **fast, calm place** to add a task in seconds, get reminded, and see your progress. It works **offline**, stores everything **on your device**, and needs **no login, no cloud sync, and no account**.

| ❌ Most planners | ✅ Tidy |
|---|---|
| Ask for accounts before you start | No login, ever |
| Sync to the cloud | Data stays on your phone |
| Scattered across apps | One place for tasks, reminders, stats |
| Heavy setup | Add a task in a few taps |

### Who is it for?

| 🎓 Student | 💼 Working Professional | 🔄 Habit Builder | 🔒 Privacy-Minded User |
|---|---|---|---|
| Study blocks, deadlines, reminders before classes | Daily priorities, work/personal split, quick capture | Streaks, daily completion, simple stats | No account, no cloud, data stays on the phone |

---

## ✨ Features

<div align="center">

| Feature | Description |
|:---|:---|
| 📝 **Tasks** | Add, edit, complete, uncomplete, delete — grouped by time of day |
| 📂 **Categories** | Work, Study, Health, Personal with color coding |
| 🔍 **Search** | Search by title & notes, filter by category |
| 🔔 **Local Reminders** | Device-native reminders + in-app notification inbox |
| 📊 **Stats & Streaks** | Progress ring, completion rate, weekly/monthly charts, daily streak |
| 🌓 **Dark Mode** | Light, dark, or system — fully mirrored |
| 🎯 **Haptics** | Haptic feedback on key actions |
| 👤 **Profile** | Editable name and settings |
| 📱 **Offline-first** | All data saved on-device with safe storage & corruption recovery |

</div>

> **Deliberately not included:** No login, no cloud sync, and no AI inside the app.

---

## 🛠 Tech Stack

| Layer | Technology |
|:---|:---|
| **Framework** | Expo SDK 58 · React Native 0.88 · React 19 |
| **Language** | TypeScript (strict mode) |
| **Routing** | Expo Router (file-based) |
| **Styling** | Uniwind + Tailwind CSS v4 (CSS variables in `global.css`) |
| **State** | Reducer-based context (`AppDataContext`) |
| **Storage** | AsyncStorage (single versioned key) |
| **Notifications** | `expo-notifications` (local reminders only) |
| **Feedback** | `expo-haptics`, `expo-clipboard` |
| **Icons** | `lucide-react-native` |
| **Fonts** | Manrope |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/go) app on your device, or an Android emulator / iOS simulator

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd tidy-app

# 2. Install dependencies
npm install

# 3. Start the development server
npx expo start
```

### Choose how to run

<table>
  <tr>
    <td><b>📱 Expo Go</b></td>
    <td>Scan the QR code with the Expo Go app on your phone</td>
  </tr>
  <tr>
    <td><b>🤖 Android emulator</b></td>
    <td><code>npx expo run-android</code></td>
  </tr>
  <tr>
    <td><b>🍎 iOS simulator</b></td>
    <td><code>npx expo run-ios</code> (macOS only)</td>
  </tr>
  <tr>
    <td><b>🔧 Development build</b></td>
    <td>Create a dev build via EAS for full native access</td>
  </tr>
</table>

You can start developing by editing files inside the **`src/app`** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

---

## 📜 Available Scripts

| Script | Description |
|:---|:---|
| `npm install` | Install project dependencies |
| `npx expo start` | Start the Expo development server |
| `npx expo run-android` | Run on Android emulator/device |
| `npx expo run-ios` | Run on iOS simulator/device |
| `npx expo lint` | Run ESLint to check code style |
| `npx tsc --noEmit` | Type-check the project with TypeScript |
| `npm run test` | Run unit tests (once tests exist) |
| `npm run reset-project` | Reset to a blank starter project |

### Other Setup Steps

- **Linting:** `npx expo lint` — or see ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- **Unit testing:** See ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- **TypeScript:** See ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

---

## 📁 Project Structure

```
tidy/
├── src/
│   ├── app/                  # Route files only (Expo Router)
│   │   ├── (tabs)/
│   │   │   ├── index.tsx     # Home
│   │   │   ├── todos.tsx     # Todos
│   │   │   ├── stats.tsx     # Stats
│   │   │   └── profile.tsx   # Profile
│   │   ├── add-task.tsx
│   │   ├── notifications.tsx
│   │   ├── about.tsx
│   │   └── _layout.tsx
│   ├── screens/              # One screen component per route
│   ├── components/           # Reusable UI components
│   ├── features/             # Hooks and pure logic (no UI)
│   ├── context/              # AppDataContext and reducer
│   ├── services/
│   │   ├── storage/          # Schema, defaults, migrations, save scheduler
│   │   └── notifications/    # Local notification scheduling
│   ├── hooks/                # Shared custom hooks
│   ├── utils/                # Helper functions
│   └── types/                # TypeScript type definitions
├── global.css                # Color tokens and Tailwind v4 config
├── app.json                  # Expo app configuration
├── AGENTS.md                 # Agent/project instructions
└── Feature.md                # Feature tracking
```

### Key Directories

- **`src/app/`** — Route files only. Each route renders a screen from `src/screens/` with no logic.
- **`src/screens/`** — Thin screen components: read data, render, call actions.
- **`src/components/`** — Reusable UI components organized by feature area.
- **`src/features/`** — Pure logic and hooks (stats, grouping, date helpers).
- **`src/context/`** — `AppDataContext` and reducer for global state.
- **`src/services/storage/`** — AsyncStorage layer: schema, defaults, migrations, save scheduler.
- **`src/services/notifications/`** — Local notification scheduling and cancellation.
- **`src/types/`** — Shared TypeScript type definitions.

---

## 💾 Data & Storage

All data lives on the device in **AsyncStorage** under one versioned key. Every save is a single all-or-nothing write, batched by a save scheduler. On app start, data is loaded, migrated if its schema version is outdated, and reset to safe defaults if corrupted.

**Current schema version:** 2 — includes tasks, categories, profile, settings, and in-app notification inbox.

> ⚠️ **Never** change the saved data shape without bumping the schema version and adding a migration step. Never write to storage outside `src/services/storage/`.

---

## 🤝 Contributing

Tidy is a local-first, privacy-focused app. Please keep the following in mind:

1. **No login, no cloud sync, no AI** — these are deliberate product decisions.
2. **Storage changes** require a schema version bump and migration step.
3. **Add dependencies** with `npx expo install`, and ask before adding a new one.
4. **Never edit `ios/` or `android/`** by hand.
5. **Check the [Expo SDK 58 docs](https://docs.expo.dev/)** before using any Expo or React Native API.
6. **Run `npx tsc --noEmit` and `npx expo lint`** before committing.
7. **Dark mode** — every screen must work in light and dark mode.
8. **No hard-coded colors** — use color tokens from `global.css`.

---

## 🗺 Roadmap

### ✅ Completed / In Progress (V1)
- [x] Add, edit, complete, delete tasks
- [x] Home, Todos, Stats, Profile tabs
- [x] Local reminders and in-app notification inbox
- [x] Dark mode, haptics, sharing
- [x] Search and category filter
- [x] Add and edit categories
- [x] Overdue and reschedule
- [x] Unit tests
- [ ] README with screenshots

### 🔜 Later (Post-V1)
- [ ] Recurring activities
- [ ] Day timeline with time blocks
- [ ] Login and cloud sync
- [ ] Subtasks, widgets, backup and export

> **Note:** Tidy stays free and local-first in V1. Login and sync are added together later, because that is when an account starts to matter.

---

## 📚 Learn More

- [Expo documentation](https://docs.expo.dev/) — Learn fundamentals or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/) — Step-by-step tutorial for Android, iOS, and web.
- [Expo Router documentation](https://docs.expo.dev/router/introduction) — File-based routing for React Native.

## 🌐 Join the Community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo) — View our open source platform and contribute.
- [Discord community](https://chat.expo.dev) — Chat with Expo users and ask questions.

---

<p align="center">
  <b>Made with ❤️ and Expo • Local-first • Privacy-first</b>
</p>

*Last updated: December 2026*