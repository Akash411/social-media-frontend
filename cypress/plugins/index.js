const path = require('path');

module.exports = (on, config) => {
  // Load the code coverage plugin
  require('@cypress/code-coverage/task')(on, config);

  // Return updated Cypress configuration
  return config;
};
