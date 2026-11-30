import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // npx playwright codegen
  await page.goto('https://playwright-mastery-academy-app.vercel.app/practice/sandbox-basic');
  await page.getByTestId('single-click-btn').click();
  await expect(page.getByTestId('single-click-status')).toContainText('Single click completed.');
  await page.pause()
  await page.getByTestId('double-click-btn').dblclick();
  await expect(page.getByTestId('double-click-status')).toContainText('Double click completed.');
  await page.getByTestId('static-practice-select').selectOption('Easy');
  await expect(page.getByText('Static dropdown selected:')).toBeVisible();
  // const text = await page.getByText('Static dropdown selected:').textContent();
  // expect(text).toBe('selected')
});

// debugging

// console.log() 

// npx playwright test tests/codegen.spec.ts --debug

// npx playwright test tests/codegen.spec.ts --headed - page.pause()

// npx playwright show-trace