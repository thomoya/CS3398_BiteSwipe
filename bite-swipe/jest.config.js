module.exports = {
  testEnvironment: "jsdom",
  transform: {
    "^.+\\.[jt]sx?$": "babel-jest",
  },
  reporters: [
    "default",
    [
      "jest-html-reporter",
      {
        pageTitle: "Pantry Unit Test Report",
        outputPath: "./test-report/pantry-test-report.html",
        includeFailureMsg: true,
      },
    ],
  ],
};

module.exports = {
  testEnvironment: "jsdom",
  transform: {
    "^.+\\.[jt]sx?$": "babel-jest",
  },
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
  },
  reporters: [
    "default",
    [
      "jest-html-reporter",
      {
        pageTitle: "Pantry Unit Test Report",
        outputPath: "./test-report/pantry-test-report.html",
        includeFailureMsg: true,
      },
    ],
  ],
};
