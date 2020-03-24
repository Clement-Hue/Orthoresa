import React from 'react';
import ReactDOM from 'react-dom';
import App from './components/App';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./css/base.css";
import store from "./components/store/store";
import {Provider} from 'react-redux';
import * as serviceWorker from './serviceWorker';
import axios from "axios"
import {SnackbarProvider} from 'notistack';
import {Button} from "@material-ui/core"
import 'moment/locale/fr';

import TokenStorage from "Components/store/tokenStorage"

// Permet de se connecter à l'api en development
if (process.env.NODE_ENV === "development") {
    axios.defaults.baseURL = process.env.REACT_APP_BASE_URL
}

// Notifications
const notistackRef = React.createRef();
const closeNotifications = key => () => {
    notistackRef.current.closeSnackbar(key);
};

// django channel
const loc = window.location

// endpoint dynamically set selon le mode production ou dévelopement
let wsStart = "ws://"  
if (loc.protocol === "https:"){
    wsStart = "wss://"
}
let endpoint = wsStart + loc.host + loc.pathname
if (process.env.NODE_ENV === "development"){ // connect au port 8000 en dev
    endpoint = process.env.REACT_APP_WEBSOCKET
}

endpoint += "rendez_vous/nouveau/"
const token = TokenStorage.getToken()
let socket = new WebSocket(endpoint,`${token}`)
socket.onmessage = (e) => {
    console.log("message",e)
}
socket.onopen = (e) => {
    console.log("open",e)
}
socket.onerror  = (e) => {
    console.log("error",e)
}

socket.onclose  = (e) => {
    console.log("close",e)
}


ReactDOM.render(
    <Provider store={store}>
        <SnackbarProvider preventDuplicate maxSnack={3} ref={notistackRef} action={(key) => (
            <Button onClick={closeNotifications(key)}> Ok </Button>
        )}>
            <App/>
        </SnackbarProvider>
    </Provider>,
    document.getElementById('root')
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
