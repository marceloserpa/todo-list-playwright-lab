import { test, expect } from '@playwright/test';

test.describe('Move the 5th item to the first position', () => {
  test('moving the 5th item to the first position reorganizes the list', async ({ page }) => {
    await page.goto('/');

    const input = page.getByRole('textbox', { name: 'New todo' });
    const items = page.getByRole('list').getByRole('listitem');

    await test.step('Add 5 items to the list.', async () => {
      // The page is server-rendered: before React hydrates, Enter submits the form natively and
      // reloads the page, discarding the item. Retry the first add as one unit until hydrated.
      await expect(async () => {
        await input.fill('Item 1');
        await input.press('Enter');
        await expect(items).toHaveText([/Item 1/]);
      }).toPass();
      for (const title of ['Item 2', 'Item 3', 'Item 4', 'Item 5']) {
        await input.fill(title);
        await input.press('Enter');
        await expect(items.filter({ hasText: title })).toHaveCount(1);
      }
      await expect(items).toHaveCount(5);
      await expect(items).toHaveText([/Item 1/, /Item 2/, /Item 3/, /Item 4/, /Item 5/]);
      await test.info().attach('Add 5 items to the list.', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });

    await test.step('Click the 5th item and move it to the first position.', async () => {
      await page
        .getByText('Item 5', { exact: true })
        .dragTo(page.getByText('Item 1', { exact: true }));
      await expect(items).toHaveText([/Item 5/, /Item 1/, /Item 2/, /Item 3/, /Item 4/]);
      await test.info().attach('Click the 5th item and move it to the first position.', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });

    await test.step('Verify the list is reorganized based on the new order.', async () => {
      await expect(items).toHaveCount(5);
      await expect(items).toHaveText([/Item 5/, /Item 1/, /Item 2/, /Item 3/, /Item 4/]);
      await test.info().attach('Verify the list is reorganized based on the new order.', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });
  });
});
