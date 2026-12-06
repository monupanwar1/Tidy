# Coding Standards

## TypeScript

- Strict mode enabled
- No `any` types - use proper typing or `unknown`
- Define types for all props, hook returns, and data models
- Shared data types live in `src/types/`
- Use type inference where obvious, explicit types where helpful

## React Native

- Functional components only (no class components)
- Use hooks for state and side effects
- Keep components focused - one job per component
- Extract reusable logic into custom hooks in `src/features/` or `src/hooks/`
- Use `FlatList` or `SectionList` for long lists, not `ScrollView` with `.map()`
- Wrap every screen in safe area handling and test with the keyboard open

## Expo Router

- Route files in `src/app/` only render a screen from `src/screens/`, no logic
- Follow Expo Router file names (lowercase, dashes)
- Use typed navigation and route params
- Modals and sheets are routes or components, never a mix of both for the same screen
- Check the Expo SDK 58 docs before using any Expo or React Native API

## Styling (Uniwind + Tailwind CSS v4)

**CRITICAL**: We are using Tailwind CSS v4, which uses CSS-based configuration.

- Style everything with Tailwind classes written inline in `className`
- All colors and theme values are CSS variables defined in `global.css`
- Tailwind classes read those variables (`bg-canvas`, `bg-card`, `text-ink`, `text-muted`, `border-line`, `bg-primary`)
- To add or change a color, edit its variable in `global.css`, with a light and a dark value, then use it through a class
- **DO NOT** create `tailwind.config.ts` or `tailwind.config.js` files (those are for v3)
- Never hard-code hex colors in components. Use the variable-based classes, or `useColorToken` when JavaScript needs a color
- Avoid the `style` prop and `StyleSheet.create`. Use `style` only for values that must be computed at runtime, such as animated values
- Every screen must work in light and dark mode

## File Organization

- Routes: `src/app/[route].tsx`
- Screens: `src/screens/[Name]/[Name]Screen.tsx`
- Components: `src/components/[area]/ComponentName.tsx`
- Feature hooks and pure logic: `src/features/[area]/`
- State: `src/context/`
- Storage and notifications: `src/services/`
- Types: `src/types/`
- Helpers: `src/utils/`, shared hooks: `src/hooks/`
- Use the `@/` import alias for anything outside the current folder

## Naming

- Components: PascalCase (`TaskRow.tsx`)
- Hooks: camelCase starting with `use` (`useTodoData.ts`)
- Utilities and logic files: camelCase (`groupTasks.ts`)
- Functions: camelCase
- Constants: SCREAMING_SNAKE_CASE
- Types: PascalCase (no prefix)

## Icons and Assets

- Icons from `lucide-react-native`
- Every icon-only button has an accessibility label
- Touch targets are at least 44 by 44 points

## State and Data Flow

- Components read app data through the `AppDataContext` hooks, never from storage directly
- Changes go through reducer actions, so state stays in one place
- Put calculations (stats, grouping, upcoming tasks) in `src/features/`, not in screens
- Keep screens thin: read data, render, call actions

## Storage

- All data is saved to AsyncStorage under one versioned key
- Never change the saved data shape without bumping the schema version and adding a migration step
- Never write to storage outside `src/services/storage/`
- Always keep corrupted-data recovery working
- Ask before changing the schema

## Validation

- Validate form input before dispatching an action (required title, valid date and time, reminder needs a time)
- Show inline error messages next to the field
- Ask before adding a validation library

## Error Handling

- Use try/catch around storage and notification calls
- Never let a failed save or a denied notification permission crash the app
- Show user-friendly messages through a toast or inline text
- Give haptic feedback for errors and warnings

## Notifications

- Schedule and cancel reminders only through `src/services/notifications/`
- Cancel the old reminder whenever a task is edited, completed or deleted
- Handle permission denied gracefully

## Testing

- Unit tests for pure logic only: stats, grouping, date helpers and the reducer, not components
- Test files live next to source files: `feature.test.ts`
- Use fake timers for time-dependent logic
- Mock AsyncStorage and notification calls in tests
- Ask before adding a test runner or any new dependency
- Always run `npx tsc --noEmit` and `npx expo lint` before committing

## Code Quality

- No commented-out code unless specified
- No unused imports or variables
- Keep functions under 50 lines when possible
- Keep components under about 200 lines, split when they grow
