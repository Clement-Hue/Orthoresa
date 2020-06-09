import React from 'react';
import ReactDOM from 'react-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './css/base.css';
import { Provider } from 'react-redux';
import axios from 'axios';
import { SnackbarProvider } from 'notistack';
import { Button } from '@material-ui/core';
import * as serviceWorker from './serviceWorker';
import store from '#components/store';
import App from '#components/App';
import 'moment/locale/fr';


// Permet de se connecter à l'api en development
/* eslint-disable global-require */
if (process.env.NODE_ENV === 'development') {
    axios.defaults.baseURL = process.env.REACT_APP_BASE_URL;
    const whyDidYouRender = require('@welldone-software/why-did-you-render');
    whyDidYouRender(React, {
        trackAllPureComponents: true,
    });
}

// Notifications
const notistackRef = React.createRef();
const closeNotifications = (key) => () => {
    notistackRef.current.closeSnackbar(key);
};


ReactDOM.render(
    <Provider store={store}>
        <SnackbarProvider
            maxSnack={5}
            ref={notistackRef}
            action={(key) => (
                <Button
                    onClick={closeNotifications(key)}
                >
                    Ok
                </Button>
            )}
        >
            <React.StrictMode>
                <App />
            </React.StrictMode>
        </SnackbarProvider>
    </Provider>,
    document.getElementById('root'),
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
