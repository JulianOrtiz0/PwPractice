import {test, expect} from '@playwright/test'


test.beforeEach(async ({page}) => {
    await page.goto('http://uitestingplayground.com/ajax')
    await page.getByRole('button', { name: 'Button Triggering AJAX Request' }).click();
})

test('Auto Waiting', async ({page}) => {
    const successButton = page.getByText('Data loaded with AJAX get request.')
    //await successButton.click()

    await successButton.waitFor({state: 'attached'})
    const text = await successButton.textContent()
    expect(text).toEqual('Data loaded with AJAX get request.')

    //await expect(successButton).toHaveText('Data loaded with AJAX get request.', {timeout: 20000})
})

test('Alternative approach', async ({page}) => {
    const successButton = page.locator('.bg-success')


    //wait for element
    await page.waitForSelector('.bg-success')

    //wait for particular response
    await page.waitForResponse('http://uitestingplayground.com/ajaxdata')


    //wait for network calls to gbe completed (NOT USE ITTTT)
    await page.waitForLoadState('networkidle')
})

