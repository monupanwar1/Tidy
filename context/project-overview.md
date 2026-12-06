# Tidy: Project Overview

> A simple, local-first daily planner for your phone

## Contents

1. Problem Statement
2. Target Users
3. Features
4. Data Architecture
5. Tech Stack
6. V1 Scope and Later
7. UI/UX Guidelines
8. Suggested Project Structure
9. Next Steps

## Problem Statement

People plan their day in too many places, and most planners ask for accounts, sync and setup before they help.

| What people plan | Where it usually lives |
| --- | --- |
| Daily tasks | Notes apps, paper, chat messages to self |
| Reminders | Phone alarms, calendar events |
| Routines | Memory, habit apps |
| Progress | Nowhere, it is never tracked |

**The result:** forgotten tasks, scattered reminders and no sense of progress.

**The solution:** Tidy is one fast, calm place to add a task in seconds, get reminded and see your progress. It works offline, stores everything on the device, and needs no login.

## Target Users

| User type | Primary needs |
| --- | --- |
| Student | Study blocks, deadlines, reminders before classes |
| Working professional | Daily priorities, work and personal split, quick capture |
| Habit builder | Streaks, daily completion, simple stats |
| Privacy-minded user | No account, no cloud, data stays on the phone |

## Features

### A. Tasks

Tasks are the core unit of Tidy. Each task has a title and optional notes, category, due date and time, and reminder.

- Add and edit a task in a few taps.
- Complete, uncomplete and delete tasks.
- View tasks for any chosen day, grouped by time of day.
- Overdue and reschedule: move a missed task to today or tomorrow (V1).

### B. Categories

Tasks can belong to a category. Four defaults exist today.

| Category | Color key |
| --- | --- |
| Work | work |
| Study | study |
| Health | health |
| Personal | personal |

In V1 users can add and edit their own categories.

### C. Search

Search on the Todos screen across task titles and notes, with a category filter (V1).

### D. Notifications

- One local reminder per task, scheduled on the device.
- In-app notification inbox with unread dots.
- Tapping a system notification opens the inbox.
- Settings for notifications and sound.

### E. Stats and Streaks

- Today's progress ring and completion rate.
- Weekly and monthly bar charts.
- Daily streak counter.

### F. Core Features

- Dark mode: light, dark or system.
- Haptic feedback on key actions.
- Share today's schedule through the system share sheet or copy it.
- Share App with a real download link (V1 fix).
- Editable profile name.
- Fully offline, with safe storage and corruption recovery.

### G. Deliberately Not Included

No login, no cloud sync and no AI inside the app. These are later decisions, see V1 Scope and Later.

## Data Architecture

### Storage Model

All data is saved on the device in AsyncStorage under one key, so every save is a single all-or-nothing write. Changes are batched by a save scheduler. On start the data is loaded, migrated if its version is old, and reset to safe defaults if it is corrupted.

### Entity Relationships

A category groups many tasks, and a task can raise many inbox notifications; profile and settings stand alone.

&#91;embedded content: data model · 5 entities\]

### Entities

**Task**

| Field | Notes |
| --- | --- |
| id | Unique id |
| title | Required |
| notes | Optional |
| categoryId | Optional, points to a category |
| dueAt | Optional date and time |
| reminderAt | Optional reminder time |
| completedAt | Set when done |
| createdAt, updatedAt | Timestamps |

**Category**

| Field | Notes |
| --- | --- |
| id | Unique id |
| name | Display name |
| color | work, study, health or personal |
| icon | Key from the category icon set |
| createdAt, updatedAt | Timestamps |

**Profile:** name.

**Settings:** color scheme (light, dark or system), notifications on or off, notification sound on or off.

**In-app notification:** id, optional task id, title, body, created time, optional read time.

### Schema Versions

| Version | Contents |
| --- | --- |
| 1 | Tasks, categories, profile, settings |
| 2 | Adds the in-app notification inbox (current) |

Any change to the saved shape needs a version bump and a migration step.

## Tech Stack

### Architecture

Screens read and change app data through one state context, which saves through the storage service and schedules reminders through the notification service.

&#91;embedded content: architecture · 6 parts\]

### Technology Choices

| Category | Technology | Notes |
| --- | --- | --- |
| Framework | Expo SDK 58, React Native 0.88, React 19 | One codebase for Android and iOS |
| Language | TypeScript | Type safety throughout |
| Routing | Expo Router | File-based routes |
| Styling | Uniwind with Tailwind v4 | Color tokens for light and dark |
| State | Reducer-based context | AppDataContext |
| Storage | AsyncStorage | Single key, versioned schema |
| Notifications | expo-notifications | Local reminders only |
| Feedback | expo-haptics, expo-clipboard | Haptics and sharing |
| Fonts | Manrope | Inter is removed in the redesign |

### Important Development Notes

- **Storage changes:** never change the saved shape without bumping the schema version and writing a migration.
- **Dependencies:** always add them with `npx expo install`, and ask before adding a new one.
- **Native folders:** never edit `ios/` or `android/` by hand.
- **Expo APIs:** check the SDK 58 docs before using any Expo or React Native API.
- **Checks:** `npx tsc --noEmit` and `npx expo lint` must pass before every commit.

## V1 Scope and Later

| Feature | V1 | Later |
| --- | :-: | :-: |
| Add, edit, complete, delete tasks | Done |  |
| Home, Todos, Stats, Profile | Done |  |
| Local reminders and inbox | Done |  |
| Dark mode, haptics, sharing | Done |  |
| Code cleanup (dead code, mock data) | Yes |  |
| UI and UX redesign | Yes |  |
| Search and category filter | Yes |  |
| Add and edit categories | Yes |  |
| Share App with a real link | Yes |  |
| Overdue and reschedule | Yes |  |
| Add-task validation | Yes |  |
| Unit tests | Yes |  |
| README with screenshots | Yes |  |
| Recurring activities |  | Yes |
| Day timeline with time blocks |  | Yes |
| Login and cloud sync |  | Yes |
| Subtasks, widgets, backup and export |  | Yes |

> **Note:** Tidy stays free and local-first in V1. Login and sync are added together later, because that is when an account starts to matter.

## UI/UX Guidelines

### Design Principles

- **Clean and minimal:** every element must earn its place.
- **One accent color:** indigo, with category colors only as small chips and icons.
- **Calm surfaces:** white cards on a soft canvas, thin borders, no heavy shadows.
- **Whitespace first:** generous padding and one idea per card.
- **One primary action per screen.**
- **Dark mode is a full mirror** of light mode.
- **Accessible:** 44 point touch targets, readable contrast, labels on icon buttons.

### Design References

- Things 3: calm, uncluttered task lists.
- Todoist: fast task capture.
- Structured: a clear view of the day.

The full screen-by-screen instructions are in the Tidy UI Redesign Spec.

### Layout Structure

```
+-------------------------------------------+
|  Good morning, Kunal              bell    |
|  Sunday, 6 December                       |
+-------------------------------------------+
|  +-------------------------------------+  |
|  |   (ring)  60%   3 of 5 tasks done   |  |
|  +-------------------------------------+  |
|                                           |
|  Categories                               |
|  [ Work  2 ]  [ Study  1 ]                |
|  [ Health 1 ] [ Personal 1 ]              |
|                                           |
|  Up next                        See all   |
|  [ ] Team standup            10:00        |
|  [ ] Study session           14:00        |
|  [ ] Evening walk            18:30        |
|                                           |
|               |
|                                    (+)    |
+-------------------------------------------+
|  Home    Todos    Stats    Profile        |
+-------------------------------------------+
```

### Color Tokens

Defined in `global.css`: primary, primary-text, primary-soft, canvas, card, line, ink, muted, danger, and one color plus a soft background for each category. Components never use hard-coded hex values.

### Micro-interactions

- **Transitions:** 150 to 250 milliseconds.
- **Task complete:** small check animation with a success haptic.
- **Delete:** toast with an Undo button instead of a confirm dialog.
- **Dialogs and sheets:** confirm dialogs for destructive actions, bottom sheets for pickers.
- **Empty states:** one icon, one line, one action when useful.

## Suggested Project Structure

```
tidy/
  src/
    app/                  route files only
      (tabs)/
        index.tsx
        todos.tsx
        stats.tsx
        profile.tsx
      add-task.tsx
      notifications.tsx
      about.tsx
      _layout.tsx
    screens/              one component per route
    components/
      common/
      home/
      todos/
      stats/
      profile/
      taskForm/
      categories/
      tasks/
    features/             hooks and pure logic, no UI
    context/              AppDataContext and reducer
    services/
      storage/            schema, defaults, migrations, save scheduler
      notifications/      local notification scheduling
    hooks/
    utils/
    types/
  global.css              color tokens
  app.json
  AGENTS.md
  Feature.md
```

## Next Steps

- [ ] Cleanup: remove dead code, mock data and the old Home hook
- [ ] Redesign shared components and the tab bar
- [ ] Redesign Add and Edit Task, with validation
- [ ] Redesign Todos, with swipe actions and overdue handling
- [ ] Add search and category filter
- [ ] Add and edit categories
- [ ] Redesign Home
- [ ] Redesign Stats
- [ ] Redesign Profile and fix Share App
- [ ] Redesign Notifications and About
- [ ] Unit tests for stats, grouping and the reducer
- [ ] README with screenshots
- [ ] Manual test pass on Android and iOS
- [ ] Tag v1.0.0

---

*Last updated: December 2026*
