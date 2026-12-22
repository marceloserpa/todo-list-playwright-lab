import { test, expect, type Locator, type Page } from '@playwright/test';

async function addTodo(page: Page, input: Locator, title: string): Promise<void> {
  await input.fill(title);
  await input.press('Enter');
  await expect(page.getByRole('checkbox', { name: `Mark "${title}" as done` })).toBeVisible();
}

test.describe('Block adding items beyond the limit of 10', () => {
  test('the application blocks adding an 11th item', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Todo list' })).toBeVisible();

    const input = page.getByRole('textbox', { name: 'New todo' });
    const items = page.getByRole('listitem');

    await test.step('Add 10 new items.', async () => {
      for (let i = 1; i <= 10; i++) {
        await addTodo(page, input, `Item ${i}`);
      }
      await expect(items).toHaveCount(10);
      await test.info().attach('Add 10 new items.', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });

    await test.step('Add 1 more item.', async () => {
      await input.fill('Item 11');
      await input.press('Enter');
      await test.info().attach('Add 1 more item.', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });

    await test.step('Verify that the application blocks the user because the limit is 10.', async () => {
      await expect(items).toHaveCount(10);
      await expect(page.getByRole('checkbox', { name: 'Mark "Item 11" as done' })).toHaveCount(0);
      await test.info().attach('Verify that the application blocks the user because the limit is 10.', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });
  });
});
