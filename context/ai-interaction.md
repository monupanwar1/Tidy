# AI Interaction Guidelines

## Communication

- Be concise and direct
- Explain non-obvious decisions briefly
- Ask before large refactors or architectural changes
- Don't add features not in the project spec
- Never delete files without clarification

## Workflow

This is the common workflow that we will use for every single feature/fix:

1. **Document** - Document the feature in @context/current-feature.md.
2. **Branch** - Create a new branch for the feature, fix, etc.
3. **Implement** - Implement the feature/fix that I describe in @context/current-feature.md
4. **Test** - Verify it works on a device or emulator, in light and dark mode. Run `npx tsc --noEmit` and `npx expo lint` to check for errors. Run `npm run test` for unit tests once they exist.
5. **Iterate** - Iterate and change things if needed
6. **Commit** - Only after typecheck, lint and tests pass and everything works. Mark the feature completed in @context/current-feature.md and add it to History in the same commit, so each feature is one commit
7. **Merge** - Open a pull request and rebase-merge it into main
8. **Delete Branch** - Delete the branch after merge
9. **Review** - Review AI-generated code periodically and on demand.

Do NOT commit without permission and until typecheck, lint and tests pass. If any of them fail, fix the issues first.

## Branching

We will create a new branch for every feature/fix. Name the branch **feature/[feature]** or **fix/[fix]**, etc. Ask to delete the branch once merged.

## Commits

- Ask before committing (don't auto-commit)
- Use conventional commit messages (feat:, fix:, chore:, etc.)
- Keep commits focused (one feature/fix per commit)
- Never put "Generated With Claude" in the commit messages

## Expo and React Native Rules

- Check the Expo SDK 58 docs before using any Expo or React Native API
- Add dependencies with `npx expo install`, and ask before adding any new one
- Never edit `ios/` or `android/` by hand
- Ask before changing the saved data shape. If it changes, bump the schema version and add a migration step
- Keep route files in `src/app/` thin, and put everything else outside it
- Never hard-code colors. Use the color tokens, so light and dark mode both work

## When Stuck

- If something isn't working after 2-3 attempts, stop and explain the issue
- Don't keep trying random fixes
- Ask for clarification if requirements are unclear

## Code Changes

- Make minimal changes to accomplish the task
- Don't refactor unrelated code unless asked
- Don't add "nice to have" features
- Preserve existing patterns in the codebase

## Code Review

Review AI-generated code periodically, especially for:

- Data safety (saves that could lose or corrupt stored data, migrations)
- Notifications (permission denied, reminders cancelled when a task changes)
- Performance (unnecessary re-renders, heavy work in lists)
- Logic errors (edge cases like no time set, midnight, overdue tasks)
- Patterns (matches the existing codebase?)