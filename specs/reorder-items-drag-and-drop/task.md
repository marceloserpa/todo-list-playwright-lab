# Move the 5th item to the first position

**Requirements**

- The list supports reordering items by clicking and moving them
- After an item is moved, the list reorganizes based on the new order

**acceptance criteria**

- Add 5 items to the list.
- Click the 5th item and move it to the first position.
- Verify that the list is reorganized based on the new order.

**Verification Results:**

- ✅ Add 5 items to the list. — chromium ✅ firefox ✅ webkit ✅
- ✅ Click the 5th item and move it to the first position. — chromium ✅ firefox ✅ webkit ✅
- ✅ Verify that the list is reorganized based on the new order. — chromium ✅ firefox ✅ webkit ✅
- Test: `e2e/reorder-items-drag-and-drop.spec.ts` · run 2026-12-22 09:36 · each browser retried once on failure
- Fix attempts: 2 (runner: first-run assertion failure was a test bug, "✕" delete button text in rows; author: one review fix round to whole-list assertions)
- Review: approved

**Evidences:**

- [chromium: Add 5 items to the list.](evidence/chromium/01-add-5-items-to-the-list.png)
- [chromium: Click the 5th item and move it to the first position.](evidence/chromium/02-click-the-5th-item-and-move-it-to-the-fi.png)
- [chromium: Verify that the list is reorganized based on the new order.](evidence/chromium/03-verify-that-the-list-is-reorganized-base.png)
- [firefox: Add 5 items to the list.](evidence/firefox/01-add-5-items-to-the-list.png)
- [firefox: Click the 5th item and move it to the first position.](evidence/firefox/02-click-the-5th-item-and-move-it-to-the-fi.png)
- [firefox: Verify that the list is reorganized based on the new order.](evidence/firefox/03-verify-that-the-list-is-reorganized-base.png)
- [webkit: Add 5 items to the list.](evidence/webkit/01-add-5-items-to-the-list.png)
- [webkit: Click the 5th item and move it to the first position.](evidence/webkit/02-click-the-5th-item-and-move-it-to-the-fi.png)
- [webkit: Verify that the list is reorganized based on the new order.](evidence/webkit/03-verify-that-the-list-is-reorganized-base.png)
- HTML report: run `npx playwright show-report` in the app repo
