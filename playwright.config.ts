import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  workers: 1,
  timeout: 30*1000,
  expect:{
    timeout: 5000,
  },
  reporter: 'html',
  use: {
   browserName: "chromium",
   headless: false
  },

});
