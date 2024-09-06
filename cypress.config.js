const { defineConfig } = require('cypress')

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter', // for html reports
  e2e: {
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);  // for html exports  
    },
    // baseUrl: 'http://localhost:5173/',
    baseUrl: 'https://ci-cd-social-media.netlify.app/',
  },
})