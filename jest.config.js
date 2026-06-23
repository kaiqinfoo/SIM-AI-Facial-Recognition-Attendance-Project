module.exports = {
  testEnvironment: "jest-environment-jsdom-sixteen",
  transform: {
    "^.+\\.[jt]sx?$": "babel-jest",
    "\\.css$": "jest-transform-stub"
  },
  moduleNameMapper: {
    "\\.module\\.css$": "identity-obj-proxy",
  },
  transformIgnorePatterns: [
    "node_modules/(?!(react-pdf|@react-pdf/primitives)/)"
  ],
};
