# Tidy 📅

A simple, local-first daily planner for your phone. Built with [Expo](https://expo.dev) and React Native.

---

## What is Tidy?

Tidy is one fast, calm place to add a task in seconds, get reminded, and see your progress. It works **offline**, stores everything **on your device**, and needs **no login, no cloud sync, and no account**.

People plan their day in too many places — notes apps, paper, chat messages, phone alarms, calendar events — and most planners ask for accounts and setup before they help. Tidy keeps it simple: your tasks, reminders, categories, and stats all live in one place, entirely on your phone.

### Who is it for?

| User type | Primary needs |
|-----------|---------------|
| **Student** | Study blocks, deadlines, reminders before classes |
| **Working professional** | Daily priorities, work/personal split, quick capture |
| **Habit builder** | Streaks, daily completion, simple stats |
| **Privacy-minded user** | No account, no cloud, data stays on the phone |

---

## Features

- **Tasks** — Add, edit, complete, uncomplete, and delete tasks. View tasks for any day, grouped by time of day.
- **Categories** — Organize tasks into categories (Work, Study, Health, Personal) with color coding.
- **Search** — Search tasks by title and notes, with category filtering.
- **Local Reminders** — Device-native reminders per task with an in-app notification inbox.
- **Stats & Streaks** — Today's progress ring, completion rate, weekly/monthly bar charts, and daily streak counter.
- **Dark Mode** — Light, dark, or system theme, fully mirrored.
- **Haptics & Sharing** — Haptic feedback on key actions, share your schedule via the system share sheet or copy link.
- **Profile** — Editable profile name and settings.
- **Offline-first** — All data saved on the device with safe storage and corruption recovery.

> **Deliberately not included:** No login, no cloud sync, and no AI inside the app.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Expo SDK 58, React Native 0.88, React 19 |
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

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/go) app on your device, or an Android emulator / iOS simulator

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd tidy-app

# Install dependencies
npm install
```

### Running the App

```bash
# Start the development server
npx expo start
```

After running `npx expo start`, choose how to open the app:

| Option | Command | Description |
|--------|---------|-------------|
| **Expo Go** | Scan the QR code with the Expo Go app | Quickest way to try the app on a physical device |
| **Android emulator** | `npx expo run-android` | Run on an Android emulator |
| **iOS simulator** | `npx expo run-ios` | Run on an iOS simulator (macOS only) |
| **Development build** | Create a dev build via EAS | Full native access for development |

You can start developing by editing files inside the **`src/app`** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

---

## Available Scripts

| Script | Description |
|--------|-------------|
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

## Project Structure

```
tidy/
  src/
    app/                  # Route files only (Expo Router)
      (tabs)/
        index.tsx         # Home
        todos.tsx         # Todos
        stats.tsx         # Stats
        profile.tsx       # Profile
      add-task.tsx
      notifications.tsx
      about.tsx
      _layout.tsx
    screens/              # One screen component per route
    components/           # Reusable UI components
      common/
      home/
      todos/
      stats/
      profile/
      taskForm/
      categories/
      tasks/
    features/             # Hooks and pure logic (no UI)
    context/              # AppDataContext and reducer
    services/
      storage/            # Schema, defaults, migrations, save scheduler
      notifications/      # Local notification scheduling
    hooks/                # Shared custom hooks
    utils/                # Helper functions
    types/                # TypeScript type definitions
  global.css              # Color tokens and Tailwind v4 config
  app.json                # Expo app configuration
  AGENTS.md               # Agent/project instructions
  Feature.md              # Feature tracking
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

## Data & Storage

All data lives on the device in **AsyncStorage** under one versioned key. Every save is a single all-or-nothing write, batched by a save scheduler. On app start, data is loaded, migrated if its schema version is outdated, and reset to safe defaults if corrupted.

**Schema version:** 2 (current) — includes tasks, categories, profile, settings, and in-app notification inbox.

> ⚠️ Never change the saved data shape without bumping the schema version and adding a migration step. Never write to storage outside `src/services/storage/`.

---

## Contributing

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

## Roadmap

### Completed / In Progress (V1)
- [x] Add, edit, complete, delete tasks
- [x] Home, Todos, Stats, Profile tabs
- [x] Local reminders and in-app notification inbox
- [x] Dark mode, haptics, sharing
- [x] Search and category filter
- [x] Add and edit categories
- [x] Overdue and reschedule
- [x] Unit tests
- [ ] README with screenshots

### Later (Post-V1)
- [ ] Recurring activities
- [ ] Day timeline with time blocks
- [ ] Login and cloud sync
- [ ] Subtasks, widgets, backup and export

> **Note:** Tidy stays free and local-first in V1. Login and sync are added together later, because that is when an account starts to matter.

---

## Learn More

- [Expo documentation](https://docs.expo.dev/) — Learn fundamentals or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/) — Step-by-step tutorial for Android, iOS, and web.
- [Expo Router documentation](https://docs.expo.dev/router/introduction) — File-based routing for React Native.

## Join the Community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo) — View our open source platform and contribute.
- [Discord community](https://chat.expo.dev) — Chat with Expo users and ask questions.

---

*Last updated: December 2026*