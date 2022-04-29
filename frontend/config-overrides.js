/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable no-param-reassign */
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin');
const { pathsToModuleNameMapper } = require('ts-jest');
const { compilerOptions } = require('./tsconfig.json');

module.exports = {
    webpack(config) {
        config.resolve.plugins = [
            ...config.resolve.plugins, new TsconfigPathsPlugin(),
        ];
        return config;
    },
    jest(config) {
        config.coveragePathIgnorePatterns = [
            'src/stories',
        ];
        config.moduleNameMapper = {
            ...config.moduleNameMapper,
            ...pathsToModuleNameMapper(
                compilerOptions.paths,
                { prefix: '<rootDir>/src/' },
            ),
        };
        config.setupFiles = [...config.setupFiles, 'jest-localstorage-mock'];
        return config;
    },
};
