# Test Action

1. Read context/current-feature.md to understand what was implemented
2. Identify the pure logic added or modified for this feature: utilities, feature logic in `src/features/`, reducer actions, date helpers and storage migrations
3. Check if tests already exist for these functions
4. For logic without tests that is worth testing, write unit tests:
   - Use the project's test runner. If the project has none yet, stop and ask before adding one
   - Focus on pure logic, not components or screens
   - Test the happy path, error cases and edge cases (no time set, midnight, overdue tasks, empty lists, corrupted or old stored data)
   - Mock AsyncStorage and notification calls
   - Use fake timers for anything that depends on the current time or date
   - Do not write tests just to write them. Use your best judgement
5. Run `npm run test` to verify all tests pass, then `npx tsc --noEmit` and `npx expo lint`
6. Report which functions are now covered and which were skipped, with a short reason for each. Include a coverage figure only if the test runner can produce one
