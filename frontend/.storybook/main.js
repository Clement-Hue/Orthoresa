const TsconfigPathsPlugin = require("tsconfig-paths-webpack-plugin");
module.exports = {
  "stories": [
    "../src/**/*.stories.mdx",
    "../src/**/*.stories.@(js|jsx|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
    "@storybook/preset-create-react-app",
    "storybook-addon-mock/register"
  ],
  "framework": "@storybook/react",
  "core": {
    "builder": "webpack5"
  },
  features: {
      emotionAlias: false
  },
  webpackFinal: async (config, { configType }) => {
    config.resolve.plugins = [
      ...config.resolve.plugins, new TsconfigPathsPlugin(),
    ];
    return config;
  }
}
