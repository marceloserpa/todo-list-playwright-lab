# Move the 5th item to the first position

**Requirements**

- The list must reorganize based on the new order after an item is moved

**acceptance criteria**

- Add 5 items to the list.
- Click the 5th item and move it to the first position.
- Check that the list is reorganized based on the new order.

**Verification Results:**

- ✅ Add 5 items to the list. — chromium ✅ firefox ✅ webkit ✅
- ✅ Click the 5th item and move it to the first position. — chromium ✅ firefox ✅ webkit ✅
- ✅ Check that the list is reorganized based on the new order. — chromium ✅ firefox ✅ webkit ✅
- Test: `e2e/reorder-items-drag-and-drop.spec.ts` · run 2026-12-22 09:04 · each browser retried once on failure
- Earlier run (09:03): webkit was flaky in "Add 5 items to the list." (`toHaveCount` failed, then passed on retry). Classification: test bug (flaky). The page is server-rendered and the add form ignores input until React hydrates. A hydration gate was added to the first step, and the final run was clean on all three browsers.
- Fix attempts: 2 (1 author fix after the first review, 1 runner fix for the flaky webkit run)
- Review: changes still requested
  - Note: the last review marked all three ACs ok. Its one remaining issue is that the hydration gate (`toPass` retrying clicks on the "active" filter, line 19) is a weak readiness check. It suggests waiting on a readiness state of the add form instead.

**Evidences:**

- [chromium: Add 5 items to the list.](evidence/chromium/01-add-5-items-to-the-list.png)
- [chromium: Click the 5th item and move it to the first position.](evidence/chromium/02-click-the-5th-item-and-move-it-to-the-fi.png)
- [chromium: Check that the list is reorganized based on the new order.](evidence/chromium/03-check-that-the-list-is-reorganized-based.png)
- [firefox: Add 5 items to the list.](evidence/firefox/01-add-5-items-to-the-list.png)
- [firefox: Click the 5th item and move it to the first position.](evidence/firefox/02-click-the-5th-item-and-move-it-to-the-fi.png)
- [firefox: Check that the list is reorganized based on the new order.](evidence/firefox/03-check-that-the-list-is-reorganized-based.png)
- [webkit: Add 5 items to the list.](evidence/webkit/01-add-5-items-to-the-list.png)
- [webkit: Click the 5th item and move it to the first position.](evidence/webkit/02-click-the-5th-item-and-move-it-to-the-fi.png)
- [webkit: Check that the list is reorganized based on the new order.](evidence/webkit/03-check-that-the-list-is-reorganized-based.png)
- HTML report: run `npx playwright show-report` in the app repo
