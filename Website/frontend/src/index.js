import React from 'react';
import ReactDOM from 'react-dom';
import App from './components/App';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./css/base.css";
import axios from 'axios';
import authReducer from "./components/store/reducers/auth";
import { createStore, compose, applyMiddleware } from 'redux';
import { Provider } from 'react-redux';
import thunk from 'redux-thunk';

axios.defaults.withCredentials = true;
axios.defaults.xsrfCookieName = 'csrftoken'
axios.defaults.xsrfHeaderName = "X-CSRFTOKEN"
// à changer en production
axios.defaults.baseURL = "http://localhost:8000/"

const composeEnhances = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose

const store = createStore(authReducer, composeEnhances(
    applyMiddleware(thunk)
));


ReactDOM.render(
  <Provider store={store} >
    <App/>
  </Provider>,
  document.getElementById('app')
);
