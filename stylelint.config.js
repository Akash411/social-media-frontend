module.exports = {
    extends: 'stylelint-config-standard',
    ignoreFiles: [
      'cypress/**/*.css',
    ],
    rules: {
      'color-no-invalid-hex': true,
      'font-family-no-duplicate-names': true,
      "selector-pseudo-class-no-unknown": [true, {
        "ignorePseudoClasses": ["global"] }],
    },
  };
  