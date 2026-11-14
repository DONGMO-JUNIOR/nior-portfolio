import { expect, test } from '@playwright/test'

test('starts the application', async ({ page }) => {
  await page.goto('/')

  await expect(page).toHaveTitle('NIOR Vue Starter')
  await expect(page.getByRole('heading', { name: 'NIOR Vue Starter' })).toBeVisible()
})

test('navigates to the about page', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'À propos' }).click()

  await expect(page).toHaveURL(/\/about$/)
  await expect(page.getByRole('heading', { name: 'À propos' })).toBeVisible()
})
