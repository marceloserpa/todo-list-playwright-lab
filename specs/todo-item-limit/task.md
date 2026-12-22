# Block adding items beyond the limit of 10

**Requirements**

- The application allows a maximum of 10 items
- The application blocks the user from adding an item when the limit of 10 has been reached

**acceptance criteria**

- Add 10 new items.
- Add 1 more item.
- Verify that the application blocks the user because the limit is 10.

**Verification Results:**

- ✅ Add 10 new items. — chromium ✅ firefox ✅ webkit ✅
- ✅ Add 1 more item. — chromium ✅ firefox ✅ webkit ✅
- ❌ Verify that the application blocks the user because the limit is 10. — chromium ❌ firefox ❌ webkit ❌
  - chromium: Error: expect(locator).toHaveCount(expected) failed (Expected: 10, Received: 11)
  - firefox: Error: expect(locator).toHaveCount(expected) failed (Expected: 10, Received: 11)
  - webkit: Error: expect(locator).toHaveCount(expected) failed (Expected: 10, Received: 11)
  - Classification: app bug. `add()` in `app/components/TodoApp.tsx` has no limit check, so the 11th item is accepted; there is no disabled input, message or cap.
- Test: `e2e/todo-item-limit.spec.ts` · run 2026-12-22 08:56 · each browser retried once on failure
- Fix attempts: 1 review fix round (locator reuse, removal of counter assertions); 1 post-verification runner analysis with no test change
- Review: approved

**Evidences:**

- [chromium: Add 10 new items.](evidence/chromium/01-add-10-new-items.png)
- [chromium: Add 1 more item.](evidence/chromium/02-add-1-more-item.png)
- [chromium: failure screenshot](evidence/chromium/03-failure-screenshot.png)
- [firefox: Add 10 new items.](evidence/firefox/01-add-10-new-items.png)
- [firefox: Add 1 more item.](evidence/firefox/02-add-1-more-item.png)
- [firefox: failure screenshot](evidence/firefox/03-failure-screenshot.png)
- [webkit: Add 10 new items.](evidence/webkit/01-add-10-new-items.png)
- [webkit: Add 1 more item.](evidence/webkit/02-add-1-more-item.png)
- [webkit: failure screenshot](evidence/webkit/03-failure-screenshot.png)
- HTML report: run `npx playwright show-report` in the app repo
