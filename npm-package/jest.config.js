/** @type {import('jest').Config} */
export default {
    testEnvironment: "node",
    roots: ["<rootDir>/__tests__"],
    transform: {
        "^.+\\.(t|j)sx?$": "@swc/jest",
    },
};
