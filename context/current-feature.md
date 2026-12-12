# Current Feature

<!-- Feature Name -->

## Status

<!-- Not Started|In Progress|Completed -->

Not Started

## Goals

<!-- Goals & requirements -->

## Notes

<!-- Any extra notes -->

## History

<!-- Keep this updated. Earliest to latest -->

- **Tidy UI Redesign** (2026-12-07): Standardized shared UI components (`Button`, `Dialog`, `BottomSheet`, `Input`, `EmptyState`, `SwipeToDeleteRow`, `ToastContext`), updated the 4-tab bar, and redesigned Home, Todos, Add/Edit Task, Stats, Profile, Notifications, About, First Run, and error states for light and dark mode.
- **Dead Code Cleanup** (2026-12-11): Removed 9 dead files (mock data, `useHomeData`, `useTheme`, `PatternBackground`, `profile/types`, `TodoCategoryStyles`), dead exports (`sendTestNotification`, `hapticWarning`, `MONTHS_FULL`, `WEEKDAY_HEADERS`, local-only exports) and 3 unused `React` imports. Collapsed duplicated logic to one source each for time formatting, category colors, the "today" rule and notification persistence — which fixed reminders being saved twice. Deleted the unused `.tidy-background*` CSS utilities and 6 unused color tokens, dropped `@expo-google-fonts/inter` and `nativewind`, and cleaned stale config and comments. Saved data shape and `SCHEMA_VERSION` (2) unchanged.
