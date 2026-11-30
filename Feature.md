# Todo App – Current Feature Status

## Completed
- Home screen reads persisted tasks, categories, and profile from AsyncStorage via `useAppData`.
- Dynamic calculations for today’s tasks, progress, category summaries, and upcoming tasks.
- Navigation wired:
  - Add-Task screen reachable via FAB (`/add-task`).
  - Bell icon in `HomeHeader` opens the Notifications screen (`/notifications` via `src/app/notifications.tsx`).
- Theme synchronization & Dark Mode:
  - Profile Dark Mode toggle updates persisted `colorScheme` (`light` / `dark` / `system`).
  - `useThemeSync` (`src/hooks/useThemeSync.ts`) and `ThemeSync` (`src/components/common/ThemeSync.tsx`) inside `AppDataProvider` sync `colorScheme` with `Uniwind.setTheme`.
  - Bottom tab bar (`src/app/(tabs)/_layout.tsx`) uses `useColorToken` for `tabBarStyle` (`--color-card`, `--color-line`) and active/inactive tint colors (`--color-primary-text`, `--color-muted`).
  - `NotificationScreen` uses `bg-canvas` so it adapts to light/dark themes.
- Share & Clipboard actions:
  - `ProfileScreen` `shareApp` uses `Share.share` with an `expo-clipboard` + `Alert` fallback.
  - `HomeScreen` `shareDailyTasks` formats today’s tasks, copies them to the clipboard via `expo-clipboard`, and shares via `Share.share` (with an `Alert` fallback).
- Verified with `npx tsc --noEmit` and `npx expo lint` (0 errors, 0 warnings).

## Next / Missing Features (aligned with build plan)

1. **Add-Task Validation Enhancements**
   - Add UI feedback for required fields (title, category).
   - Auto-focus on title after opening.
2. **Sync UI Refresh after Adding a Task**
   - Ensure Home screen automatically re-renders when a new task is added (context already updates, verify).
3. **Unit Tests**
   - Add unit tests for `useAppData` and Home calculations.
4. **Documentation**
   - Update `README.md` with current navigation flow and screenshots of Home with persisted data.

## Build Plan Alignment
- All changes respect the Expo SDK version (`~58.0.26`) – no new native modules added.
- Uses `npx expo install` for any future dependencies.
- Follows Expo Router conventions (`src/app/` routes, `src/app/_layout.tsx` wraps routes with `AppDataProvider`, `ThemeSync`, and `StorageGate`).
