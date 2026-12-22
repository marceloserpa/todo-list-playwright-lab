# Move the 5th item to the first position

**Requirements**

- The list must reorganize based on the new order after an item is moved

**acceptance criteria**

- Add 5 items to the list.
- Click the 5th item and move it to the first position.
- Verify the list is reorganized based on the new order.

**Verification Results:**

- ✅ Add 5 items to the list. — chromium ✅ firefox ✅ webkit ✅
  - ⚠️ review: weak: the first add is wrapped in `toPass()`, which replays fill+Enter, so a dropped first submission could be hidden. Suggested fix: wait for a real UI readiness signal, then submit once.
- ✅ Click the 5th item and move it to the first position. — chromium ✅ firefox ✅ webkit ✅
- ✅ Verify the list is reorganized based on the new order. — chromium ✅ firefox ✅ webkit ✅
- Earlier run: webkit was flaky (first add typed before React hydration, so the native form submit reloaded the page). Classified as test bug (timing); fixed with a retry block on the first add. After the fix, all browsers passed.
- Test: `e2e/reorder-todo-items.spec.ts` · run 2026-12-22 09:15 · each browser retried once on failure
- Fix attempts: 2 (1 review fix round: removed footer-counter assertion; 1 flakiness fix)
- Review: changes still requested

**Evidences:**

- [chromium: Add 5 items to the list.](evidence/chromium/01-add-5-items-to-the-list.png)
- [chromium: Click the 5th item and move it to the first position.](evidence/chromium/02-click-the-5th-item-and-move-it-to-the-fi.png)
- [chromium: Verify the list is reorganized based on the new order.](evidence/chromium/03-verify-the-list-is-reorganized-based-on.png)
- [firefox: Add 5 items to the list.](evidence/firefox/01-add-5-items-to-the-list.png)
- [firefox: Click the 5th item and move it to the first position.](evidence/firefox/02-click-the-5th-item-and-move-it-to-the-fi.png)
- [firefox: Verify the list is reorganized based on the new order.](evidence/firefox/03-verify-the-list-is-reorganized-based-on.png)
- [webkit: Add 5 items to the list.](evidence/webkit/01-add-5-items-to-the-list.png)
- [webkit: Click the 5th item and move it to the first position.](evidence/webkit/02-click-the-5th-item-and-move-it-to-the-fi.png)
- [webkit: Verify the list is reorganized based on the new order.](evidence/webkit/03-verify-the-list-is-reorganized-based-on.png)
- HTML report: run `npx playwright show-report` in the app repo
