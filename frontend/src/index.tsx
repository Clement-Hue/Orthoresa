import React from 'react';
import ReactDOM from 'react-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './css/base.css';
import { Provider } from 'react-redux';
import axios from 'axios';
import { SnackbarProvider } from 'notistack';
import { Button, createTheme, ThemeProvider } from '@mui/material';
import store from 'store';
import App from 'components/App';
import 'moment/locale/fr';
import { AlertSnackbarProvder } from 'components/share/alert-snackbar';
import { Theme } from '@mui/material/styles';
import * as serviceWorker from './serviceWorker';

// Permet de se connecter à l'api en development
/* eslint-disable global-require */
if (process.env.NODE_ENV === 'development') {
    axios.defaults.baseURL = process.env.REACT_APP_BASE_URL;
}

declare module '@mui/styles/defaultTheme' {
    interface DefaultTheme extends Theme {}
}

// Notifications
const notistackRef: any = React.createRef();
const closeNotifications = (key: any) => () => {
    notistackRef.current.closeSnackbar(key);
};

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#ff7f50',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#984141',
        },
    },
});

ReactDOM.render(
    <Provider store={store}>
        <ThemeProvider theme={theme}>
            <SnackbarProvider
                maxSnack={5}
                ref={notistackRef}
                action={(key) => (
                    <Button onClick={closeNotifications(key)}>
                        Ok
                    </Button>
                )}
            >
                <AlertSnackbarProvder>
                    <App />
                </AlertSnackbarProvder>
            </SnackbarProvider>
        </ThemeProvider>
    </Provider>,
    document.getElementById('root'),
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
