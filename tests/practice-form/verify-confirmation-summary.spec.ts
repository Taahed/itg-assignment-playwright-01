// spec: specs/practice-form.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import {
  fillPracticeForm,
  holdBrowserOpen,
  PRACTICE_FORM_CITY,
  PRACTICE_FORM_STATE,
  stepDelay,
  submitPracticeForm,
} from './practice-form.helpers';

test.describe('Practice Form', () => {
  // test.afterEach(async ({ page }) => {
  //   await holdBrowserOpen(page);
  // });

  test('Verify confirmation modal shows all submitted field values', async ({ page }) => {
    // 1. Fill the form with the standard test profile
    await page.goto('https://demoqa.com/automation-practice-form');
    await stepDelay(page);
    await fillPracticeForm(page);

    // 2. Submit and open the confirmation modal
    await submitPracticeForm(page);
    await expect(page.getByText('Thanks for submitting the form')).toBeVisible();
    await stepDelay(page);

    const summary = page.locator('.modal-body table');

    // 3–10. Verify each summary row matches submitted data
    await expect(summary).toContainText('Tamer Aghbar');
    await stepDelay(page);
    await expect(summary).toContainText('tamer@email.com');
    await stepDelay(page);
    await expect(summary).toContainText('Male');
    await stepDelay(page);
    await expect(summary).toContainText('0595100200');
    await stepDelay(page);
    await expect(summary).toContainText('05 June,2000');
    await stepDelay(page);
    await expect(summary).toContainText('Sports, Music');
    await stepDelay(page);
    await expect(summary).toContainText('123 main st, anytown, apt 3b, IL 62701');
    await stepDelay(page);
    await expect(summary).toContainText(`${PRACTICE_FORM_STATE} ${PRACTICE_FORM_CITY}`);
    await stepDelay(page);
  });
});
