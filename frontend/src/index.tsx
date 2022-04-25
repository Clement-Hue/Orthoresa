import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import axios from 'axios';
import { ThemeProvider } from '@mui/material/styles';
import store from 'store';
import App from 'components/app';
import 'moment/locale/fr';
import { AlertSnackbarProvder } from 'components/share/alert-snackbar';
import theme from 'theme';
import { BrowserRouter as Router } from 'react-router-dom';
import { CssBaseline } from '@mui/material';
import { QueryClient, QueryClientProvider } from 'react-query';
import queryClientConfig from 'query-client.config.';
import * as serviceWorker from './serviceWorker';

axios.defaults.baseURL = process.env.REACT_APP_BASE_URL;

const queryClient = new QueryClient(queryClientConfig);

ReactDOM.render(
    <Provider store={store}>
        <ThemeProvider theme={theme}>
            <QueryClientProvider client={queryClient}>
                <AlertSnackbarProvder>
                    <Router>
                        <CssBaseline />
                        <App />
                    </Router>
                </AlertSnackbarProvder>
            </QueryClientProvider>
        </ThemeProvider>
    </Provider>,
    document.getElementById('root'),
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
