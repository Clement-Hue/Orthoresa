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
axios.defaults.baseURL = "http://localhost:8000/" // à changer en production

axios.interceptors.request.use( 
    config => {
        const token = localStorage.getItem('token') 
        config.headers.Authorization =  `Bearer ${token}`;
        return config;
    }, error => {
        Promise.reject(error)
  },
);

//Add a response interceptor

axios.interceptors.response.use((response) => {
    return response
 }, error => {
    const originalRequest = error.config;
 
    if (error.response.status === 401 && originalRequest.url === `${axios.defaults.baseURL}/auth/token/refresh/` ) {
        return Promise.reject(error);
    }
 
    if (error.response.status === 401 && !originalRequest._retry) {
 
        originalRequest._retry = true;
        const refresh_token = localStorage.getItem('refresh_token') 
        return axios.post('/auth/token/refresh/',
            {
                "refresh": refresh_token, 
            })
            .then(response => {
                if (response.status === 201) {
                    const token = response.data.access
                    localStorage.setItem('token',token)
                    return axios(originalRequest);
                }
            })
    }
    return Promise.reject(error);
 });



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
