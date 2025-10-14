import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment file based on NODE_ENV [cite: 18]
dotenv.config({ path: `.env.${process.env.NODE_ENV || 'dev'}` }); // [cite: 19]

export default defineConfig({
  testDir: './src/tests', // [cite: 21]
  timeout: 30_000, // [cite: 22]
  retries: process.env.CI ? 2 : 0, // [cite: 23]
  workers: process.env.CI ? 4 : undefined, // [cite: 24]
  reporter: [ // [cite: 25]
    ['line'], // [cite: 27]
    ['html', { open: 'never' }], // [cite: 28]
    ['allure-playwright'] // Allure integration [cite: 30]
  ],
  use: { // [cite: 31]
    baseURL: process.env.BASE_URL || process.env.URL || 'https://www.demoblaze.com', // fallback if env missing
    headless: true, // [cite: 33]
    trace: 'on-first-retry', // Capture trace only on first retry [cite: 34, 40]
    screenshot: 'only-on-failure', // Keep screenshots only for failed tests [cite: 36, 41]
    video: 'retain-on-failure', // Record video only if test fails [cite: 37, 42]
    viewport: { width: 1280, height: 720 }, // [cite: 43]
    actionTimeout: 15_000,
  },
});