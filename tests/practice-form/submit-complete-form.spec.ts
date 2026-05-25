// spec: specs/practice-form.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { fillPracticeForm, holdBrowserOpen, stepDelay } from './practice-form.helpers';

test.describe('Practice Form', () => {
  // test.afterEach(async ({ page }) => {
  //   await holdBrowserOpen(page);
  // });

  test('Submit complete student registration form successfully', async ({ page }) => {
    // 1. Navigate to practice form and confirm headings are visible
    await page.goto('https://demoqa.com/automation-practice-form');
    await stepDelay(page);
    await expect(page.getByRole('heading', { name: 'Practice Form' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Student Registration Form' })).toBeVisible();
    await stepDelay(page);

    // 2–9. Fill the form with the standard test profile (NCR / Delhi)
    await fillPracticeForm(page);

    await expect(page.getByRole('textbox', { name: 'First Name' })).toHaveValue('Tamer');
    await expect(page.getByRole('textbox', { name: 'Last Name' })).toHaveValue('Aghbar');
    await expect(page.getByRole('textbox', { name: 'name@example.com' })).toHaveValue('tamer@email.com');
    await expect(page.getByRole('radio', { name: 'Male', exact: true })).toBeChecked();
    await expect(page.getByRole('textbox', { name: 'Mobile Number' })).toHaveValue('0595100200');
    await expect(page.locator('#dateOfBirthInput')).toHaveValue('05 Jun 2000');
    await expect(page.getByRole('checkbox', { name: 'Sports' })).toBeChecked();
    await expect(page.getByRole('checkbox', { name: 'Music' })).toBeChecked();
    await expect(page.getByRole('textbox', { name: 'Current Address' })).toHaveValue(
      '123 main st, anytown, apt 3b, IL 62701',
    );
    await stepDelay(page);

    // 10. Click Submit and verify confirmation modal
    await page.getByRole('button', { name: 'Submit' }).click();
    await stepDelay(page);
    await expect(page.getByText('Thanks for submitting the form')).toBeVisible();
    await stepDelay(page);
  });
});
