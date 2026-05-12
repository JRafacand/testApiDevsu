const { defineConfig } = require('cypress');

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports',
    reportFilename: 'demoblaze-api-report',
    overwrite: true,
    html: true,
    json: false,
    charts: true,
    reportTitle: 'Demoblaze REST API - Resultados de pruebas',
    reportPageTitle: 'Demoblaze REST API Tests',
    embeddedScreenshots: true,
    inlineAssets: true,
  },
  e2e: {
    baseUrl: 'https://www.demoblaze.com',
    supportFile: false,
    specPattern: 'cypress/e2e/**/*.cy.js',
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      return config;
    },
  },
});