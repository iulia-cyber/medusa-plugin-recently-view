module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/src"],
  testMatch: ["**/__tests__/**/*.test.ts"],
  moduleNameMapper: {
    "^@medusajs/utils$": "<rootDir>/node_modules/@medusajs/utils",
    "^@medusajs/types$": "<rootDir>/node_modules/@medusajs/types",
  },
}
