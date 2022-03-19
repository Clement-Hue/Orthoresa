const path = require('path');

module.exports = function override(config) {
    // do stuff with the webpack config...
    // eslint-disable-next-line no-param-reassign
    config.resolve.alias = {
        ...config.resolve.alias,
        '#actions': path.resolve('src', 'store/actions'),
        '#share': path.resolve('src', 'components/share'),
    };
    return config;
};
