import { test, expect } from '@playwright/test';

test.describe('Move the 5th item to the first position', () => {
  test('moves the 5th item to the first position by drag and drop', async ({ page }) => {
    await page.goto('/');

    const items = page.getByRole('listitem');
    const remainingCount = page.getByText('5 items left');
    const initialOrder = [/^Item 1\s*✕?$/, /^Item 2\s*✕?$/, /^Item 3\s*✕?$/, /^Item 4\s*✕?$/, /^Item 5\s*✕?$/];
    const reorderedOrder = [/^Item 5\s*✕?$/, /^Item 1\s*✕?$/, /^Item 2\s*✕?$/, /^Item 3\s*✕?$/, /^Item 4\s*✕?$/];

    await test.step('Add 5 items to the list.', async () => {
      const input = page.getByRole('textbox', { name: 'New todo' });
      const addButton = page.getByRole('button', { name: 'Add' });

      for (const name of ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5']) {
        await input.fill(name);
        await addButton.click();
      }

      await expect(items).toHaveText(initialOrder);
      await expect(remainingCount).toBeVisible();
      await test.info().attach('Add 5 items to the list.', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });

    await test.step('Click the 5th item and move it to the first position.', async () => {
      const fifthItem = items.filter({ hasText: 'Item 5' });
      const firstItem = items.filter({ hasText: 'Item 1' });

      await fifthItem.dragTo(firstItem);

      await expect(items).toHaveText(reorderedOrder);
      await test.info().attach('Click the 5th item and move it to the first position.', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });

    await test.step('Verify that the list is reorganized based on the new order.', async () => {
      await expect(items).toHaveText(reorderedOrder);
      await expect(remainingCount).toBeVisible();
      await test.info().attach('Verify that the list is reorganized based on the new order.', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });
  });
});
