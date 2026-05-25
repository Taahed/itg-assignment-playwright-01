// spec: specs/practice-form.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { fillPracticeForm, holdBrowserOpen, stepDelay, submitPracticeForm } from './practice-form.helpers';

test.describe('Practice Form', () => {
  // test.afterEach(async ({ page }) => {
  //   await holdBrowserOpen(page);
  // });

  test('Reject submission when mobile number is not 10 digits', async ({ page }) => {
    // 1–2. Fill form with invalid mobile and remaining profile fields
    await page.goto('https://demoqa.com/automation-practice-form');
    await stepDelay(page);
    await fillPracticeForm(page, { mobile: '12345' });

    await expect(page.getByRole('textbox', { name: 'Mobile Number' })).toHaveValue('12345');
    await stepDelay(page);

    // 3. Submit should be blocked; modal must not appear
    await submitPracticeForm(page);
    await expect(page.getByText('Thanks for submitting the form')).not.toBeVisible();
    await stepDelay(page);
    await expect(page.getByRole('heading', { name: 'Practice Form' })).toBeVisible();
    await stepDelay(page);
    await expect(page.getByRole('textbox', { name: 'First Name' })).toHaveValue('Tamer');
    await stepDelay(page);
    await expect(page.getByRole('textbox', { name: 'Last Name' })).toHaveValue('Aghbar');
    await stepDelay(page);
  });
});
