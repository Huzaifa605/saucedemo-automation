const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com",
    // The suite runs against a live public demo site, so allow one retry in CI
    // to absorb network blips. Local interactive runs never retry.
    retries: {
      runMode: 1,
      openMode: 0,
    },
    screenshotOnRunFailure: true,
    video: false,
  },
});
