import { test, expect } from '@playwright/test';

test.describe('Move the 5th item to the first position', () => {
  test('moves the 5th item to the first position and reorders the list', async ({ page }) => {
    await page.goto('/');

    const input = page.getByRole('textbox', { name: 'New todo' });
    const addButton = page.getByRole('button', { name: 'Add' });
    const rows = page.getByRole('listitem');

    await test.step('Add 5 items to the list.', async () => {
      // The server-rendered form is inert until React hydrates: an early fill/Add click is
      // lost (native submit / input reset). A filter button only reacts once hydrated, so
      // retry clicking it until its pressed state flips, then go back to the "all" filter.
      const activeFilter = page.getByRole('button', { name: 'active', exact: true });
      await expect(async () => {
        await activeFilter.click();
        await expect(activeFilter).toHaveAttribute('aria-pressed', 'true');
      }).toPass();
      const allFilter = page.getByRole('button', { name: 'all', exact: true });
      await allFilter.click();
      await expect(allFilter).toHaveAttribute('aria-pressed', 'true');

      for (const n of [1, 2, 3, 4, 5]) {
        await input.fill(`Item ${n}`);
        await addButton.click();
        await expect(rows).toHaveCount(n);
        await expect(rows.filter({ hasText: `Item ${n}` })).toBeVisible();
      }

      await expect(rows).toHaveText([/Item 1/, /Item 2/, /Item 3/, /Item 4/, /Item 5/]);

      await test.info().attach('Add 5 items to the list.', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });

    await test.step('Click the 5th item and move it to the first position.', async () => {
      const fifthItem = rows.filter({ hasText: 'Item 5' });
      const firstItem = rows.filter({ hasText: 'Item 1' });

      await fifthItem.dragTo(firstItem);
      await expect(rows.nth(0)).toHaveText(/Item 5/);

      await test.info().attach('Click the 5th item and move it to the first position.', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });

    await test.step('Check that the list is reorganized based on the new order.', async () => {
      await expect(rows).toHaveText([/Item 5/, /Item 1/, /Item 2/, /Item 3/, /Item 4/]);
      await expect(rows).toHaveCount(5);

      await test.info().attach('Check that the list is reorganized based on the new order.', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });
  });
});
