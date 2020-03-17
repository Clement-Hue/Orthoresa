import React from 'react';
import ReactDOM from 'react-dom';
import App from './components/App';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./css/base.css";
import store from "./components/store/store";
import { Provider } from 'react-redux';
import * as serviceWorker from './serviceWorker';
import axios from "axios"
import 'moment/locale/fr';


// Permet de se connecter à l'api en development
if (process.env.NODE_ENV === "development"){
  axios.defaults.baseURL = process.env.REACT_APP_BASE_URL
}

ReactDOM.render(
  <Provider store={store} >
    <App/>
  </Provider>,
  document.getElementById('root')
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
