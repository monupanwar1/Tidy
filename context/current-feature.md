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
- **Home Defaults + Always-On Stats** (2026-12-12): Home renders the same sections every time — `ProgressCard`, then categories (always visible, `0` by default), then today's full pending list — with no full-screen empty state and a muted "Nothing upcoming" row on empty days. Share schedule and "See all" sit side by side as pill buttons in the Upcoming header. "See all" opens the Todos tab on today with the All filter through route params plus a reset token, so it overrides whatever date and filter the mounted tab was left on. Stats lost its `hasHistory` gate, so tabs, summary, chart, cards and streak banner always render and update live; removed `StatsEmptyState`, `hasHistory` and the never-rendered `bestStreak`. Saved data shape and `SCHEMA_VERSION` (2) unchanged.
