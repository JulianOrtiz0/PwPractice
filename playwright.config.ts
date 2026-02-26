import { defineConfig, devices } from '@playwright/test';
import type { TestOptions } from './test-options';
require('dotenv').config()

export default defineConfig<TestOptions>({

  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['allure-playwright'],
    ['dot'],
    ['junit', {outputFile: 'test-reports/junitReport.xml'}],
    ['json', {outputFile: 'test-reports/jsonReport.json'}]
  ],
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'http://localhost:4200',
    //baseURL: process.env.BASE_URL === "1" ? 'http://localhost:4200' : 'http://localhost:4201',
    globalsQaUrl: 'https://www.globalsqa.com/demo-site/draganddrop/',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'dev',
      use: { 
        ...devices['Desktop Chrome'],
        //baseURL: 'http://localhost:4200'
        //globalsQaUrl: 'https://www.globalsqa.com/demo-site/draganddrop/',
       },
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'] 
      },
    },
    {
      name: 'PageObjectsFullScreen',
     testMatch: 'usePageObject.spec.ts',
     use: {
      viewport: {width: 1920, height: 1080}
     }
    },
    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
 
  ],
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:4200',
  }

});
