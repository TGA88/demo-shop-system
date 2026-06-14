// packages/api/../../jest.config.ts
// import type { Config } from 'jest';

/** @type {import('jest').Config}  */

import type { Config } from 'jest';

import baseConfig from '../../jest.config.features';

// console.log("baseRootDir",baseConfig.rootDir)
// console.log("cwd=>",process.cwd())
// console.log("__dirname=>",__dirname)

const featureConfig: Config = {
  rootDir: __dirname,
  ...baseConfig,
  moduleNameMapper: {
    ...(baseConfig.moduleNameMapper || {}),
    '^@demo-shop-lib/(.*)$': '<rootDir>/lib/$1',
    '^@feature-product/(.*)$': '<rootDir>/lib/feature-product/$1',
    '^@ui-components/(.*)$': '<rootDir>/lib/ui-components/$1',
    '^@ui-functions/(.*)$': '<rootDir>/lib/ui-functions/$1',
    '^@ui-state-redux/(.*)$': '<rootDir>/lib/ui-state-redux/$1',
  },
};
// console.log("featureRootDir",featureConfig.rootDir)

export default featureConfig;
