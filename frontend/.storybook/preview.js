import theme from '../src/theme';
import { ThemeProvider } from "@mui/material";
import withMock from "storybook-addon-mock";

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
}


export const decorators = [
  (Story) => (
      <ThemeProvider theme={theme}>
        {Story()}
      </ThemeProvider>
  ),
    withMock
];
