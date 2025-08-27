/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/test/setup.js"],

  // Transform JS/TS/JSX/TSX with Babel
  transform: {
    "^.+\\.[tj]sx?$": "babel-jest",
  },

  // Mock styles and file assets that Vite usually handles
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    "\\.(gif|jpg|jpeg|png|svg|webp|avif)$": "<rootDir>/src/test/fileMock.js",
  },

  testPathIgnorePatterns: ["/node_modules/", "/dist/"],
};
