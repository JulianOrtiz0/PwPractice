import { test, expect } from '@playwright/test';


test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})


test('Locator Syntax Rules', async ({ page }) => {
    //Tag name
    await page.locator('input')

    //by ID
    await page.locator('#inputEmail')

    //by attr
    await page.locator('[placeholder="Email"]')

    //by class value(full)
    await page.locator('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')

    //combine diff selectors
    await page.locator('input[placeholder="Email"][nbinput]')

    //by xpath
    await page.locator('//*[@id="inputEmail"]')

    //by text
    await page.locator('text=Using the Grid')

    //by partial text match
    await page.locator(':text("Using")')

    //by exact text match
    await page.locator(':text-is("Using the Grid")')
})


test('User facing locators', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email' }).first().click()
    await page.getByRole('button', { name: 'Sing in' }).first().click()
    î
    await page.getByLabel('Email').first().click()
    await page.getByPlaceholder('Jane Doe').click()
    await page.getByText('Using the Grid').click()
    await page.getByTestId('SignIn').click()
    await page.getByTitle('Iot Dashboard').click()
})


test('locating child elements', async ({ page }) => {
    await page.locator('nb-card nb-radio :text-is("Option 1")').click()
    await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option 2")').click()

    await page.locator('nb-card').getByRole('button', { name: "Sign in" }).first().click()

    await page.locator('nb-card').nth(3).getByRole('button').click()
})

test('locating parent elements', async ({ page }) => {
    await page.locator('nb-card', { hasText: "Using the Grid" }).getByRole('textbox', { name: 'Email' }).click()
    await page.locator('nb-card', { has: page.locator('#inputEmail') }).getByRole('textbox', { name: 'Email' }).click()

    await page.locator('nb-card').filter({ hasText: "Basic form" }).getByRole('textbox', { name: 'Email' }).click()
    await page.locator('nb-card').filter({ has: page.locator('.status-danger') }).getByRole('textbox', { name: "Password" }).click()

    await page.locator('nb-card').filter({ has: page.locator('nb-checkbox') }).filter({ hasText: "Sign in" })
        .getByRole('textbox', { name: 'Email' }).click()


    await page.locator(':text-is("Using the Grid")').locator('..').getByRole('textbox', { name: 'Email' }).click()
})