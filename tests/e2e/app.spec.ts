import { expect, test } from '@playwright/test'

test('starts the application', async ({ page }) => {
  await page.goto('/')

  await expect(page).toHaveTitle('DONGMO Junior — Développeur Web')
  await expect(page.getByRole('heading', { name: 'Je construis des expériences web claires et utiles.' })).toBeVisible()
})

test('navigates to the about page', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'À propos' }).click()

  await expect(page).toHaveURL(/\/a-propos$/)
  await expect(page.getByRole('heading', { name: 'À propos' })).toBeVisible()
})
