import theme from '../src/theme';
import { CssBaseline, ThemeProvider } from '@mui/material';
import withMock from "storybook-addon-mock";
import myStore from '../src/store';
import { Provider } from 'react-redux';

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
      <Provider store={myStore}>
        <ThemeProvider theme={theme}>
            <CssBaseline/>
          {Story()}
        </ThemeProvider>
      </Provider>
  ),
    withMock
];
