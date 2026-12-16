import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries: 1,
  workers: 1,
  timeout: 30*1000,
  expect:{
    timeout: 5000,
  },
  reporter: 'html',
  use: {
    baseURL: 'https://eventhub.rahulshettyacademy.com',
    headless: false
  },

  projects:[

{
    name: 'chromium',
    use: {...devices['Desktop Chrome']},
},
{
    name: 'firefox',
    use: {...devices['Desktop Firefox']},
}
  ]
});
