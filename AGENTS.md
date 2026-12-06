# Tidy

A simple, local-first daily activity scheduler for mobile, built with Expo and React Native. No login, no backend, no AI inside the app.

## Context Files

Read these files before starting any task:

- context/project-overview.md
- context/coding-standards.md
- context/ai-interaction.md
- context/current-feature.md

## Commands

- Dev server: `npx expo start`
- Typecheck: `npx tsc --noEmit`
- Lint: `npx expo lint`
- Test: `npm run test` (once unit tests exist)

## Storage

All data lives on the device in AsyncStorage under one versioned key. There is no database and no server.
IMPORTANT: Never change the saved data shape without asking first. If it changes, bump the schema version and add a migration step.
IMPORTANT: Never write to storage outside `src/services/storage/`.

## Expo

IMPORTANT: Check the Expo SDK 58 docs before using any Expo or React Native API.
Add dependencies with `npx expo install`, and ask first. Never edit `ios/` or `android/` by hand.

## Commits

IMPORTANT: Never mention any AI tool (Claude, ChatGPT, Codex, Gemini or others) in commit messages, and never add AI attribution lines. Follow the commit rules in context/ai-interaction.md.
