// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  use: {
    browserName: 'chromium', // Only Chromium
    headless: false,         // Show browser
    launchOptions: {
      slowMo: 100,           // Slow down actions so you can see them
    },
  },
  workers: 1,                // Run tests sequentially
  reporter: [
    ['list'],                // Show test progress in console
    ['json', { outputFile: 'test-results/results.json' }], // Save JSON report
  ],
});
