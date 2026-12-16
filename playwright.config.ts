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
    headless: false,
    browserName: 'chromium',
    
   
  },

  projects:[

{
    name: 'chromium',
    use: {
       browserName: 'chromium',
       viewport: null,
       launchOptions: { args: ['--start-maximized'] }
    },
  },
{
    name: 'firefox',
    use: {
       browserName: 'firefox',
       viewport: null,
       launchOptions: { args: ['--start-maximized'] }
}
}    
  ]
});
