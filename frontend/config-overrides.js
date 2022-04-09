// eslint-disable-next-line import/no-extraneous-dependencies
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin');

module.exports = function override(config) {
    // eslint-disable-next-line no-param-reassign
    config.resolve.plugins = [
        ...config.resolve.plugins, new TsconfigPathsPlugin(),
    ];
    return config;
};
