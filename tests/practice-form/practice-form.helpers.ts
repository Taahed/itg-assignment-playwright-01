import type { Page } from '@playwright/test';

export const STEP_DELAY_MS = 1000;

export const PRACTICE_FORM_STATE = 'NCR';
export const PRACTICE_FORM_CITY = 'Delhi';

/** Wait 1s between test steps so actions are easy to follow in headed runs. */
export async function stepDelay(page: Page): Promise<void> {
  if (process.env.CI) return;
  await page.waitForTimeout(STEP_DELAY_MS);
}

/** Keep the browser open after the test ends (stop the run with Ctrl+C). */
export async function holdBrowserOpen(_page: Page): Promise<void> {
  if (process.env.CI) return;
  await new Promise<void>(() => {});
}

export async function fillPracticeForm(
  page: Page,
  options?: { mobile?: string },
): Promise<void> {
  const mobile = options?.mobile ?? '0595100200';

  await page.getByRole('textbox', { name: 'First Name' }).fill('Tamer');
  await stepDelay(page);
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Aghbar');
  await stepDelay(page);
  await page.getByRole('textbox', { name: 'name@example.com' }).fill('tamer@email.com');
  await stepDelay(page);
  await page.getByRole('radio', { name: 'Male', exact: true }).click();
  await stepDelay(page);
  await page.getByRole('textbox', { name: 'Mobile Number' }).fill(mobile);
  await stepDelay(page);

  await page.locator('#dateOfBirthInput').click();
  await stepDelay(page);
  const datePicker = page.getByRole('dialog', { name: 'Choose Date' });
  await datePicker.getByRole('combobox').first().selectOption('June');
  await stepDelay(page);
  await datePicker.getByRole('combobox').nth(1).selectOption('2000');
  await stepDelay(page);
  await page.getByRole('gridcell', { name: 'Choose Monday, June 5th,' }).click();
  await stepDelay(page);

  await page.getByRole('checkbox', { name: 'Sports' }).check();
  await stepDelay(page);
  await page.getByRole('checkbox', { name: 'Music' }).check();
  await stepDelay(page);
  await page.getByRole('textbox', { name: 'Current Address' }).fill(
    '123 main st, anytown, apt 3b, IL 62701',
  );
  await stepDelay(page);

  await page.locator('#react-select-3-input').click();
  await stepDelay(page);
  await page.getByRole('option', { name: PRACTICE_FORM_STATE }).click();
  await stepDelay(page);
  await page.locator('#react-select-4-input').click();
  await stepDelay(page);
  await page.getByRole('option', { name: PRACTICE_FORM_CITY }).click();
  await stepDelay(page);
}

export async function submitPracticeForm(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Submit' }).click();
  await stepDelay(page);
}
