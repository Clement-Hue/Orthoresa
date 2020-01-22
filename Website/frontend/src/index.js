import React from 'react';
import ReactDOM from 'react-dom';
import App from './components/App';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./css/base.css";
import axios from 'axios';
import store from "./components/store/store";
import { Provider } from 'react-redux';
import * as actions from "./components/store/actions/auth";
import createAuthRefreshInterceptor from 'axios-auth-refresh';


//axios.defaults.xsrfCookieName = 'csrftoken'
//axios.defaults.xsrfHeaderName = "X-CSRFTOKEN"
axios.defaults.withCredentials = true;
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




// Function that will be called to refresh authorization
const refreshAuthLogic = failedRequest => axios.post('/auth/token/refresh/',
{'refresh': localStorage.getItem('refresh_token')}).then(response => {
    localStorage.setItem('token', response.data.access);
    failedRequest.response.config.headers['Authorization'] = 'Bearer ' + response.data.access;
    return Promise.resolve();
});

// Instantiate the interceptor (you can chain it as it returns the axios instance)
createAuthRefreshInterceptor(axios, refreshAuthLogic);



//Add a response interceptor
//axios.interceptors.response.use(
//    response => {
//        return response
//    }, 
//    error => {
//     const {
//         config,
//         response: {status,data},
//     } = error; // obtention de config et response de error
//     const originalRequest = config;
//     if (status == 401 && data.code === "token_not_valid"){
//            store.dispatch(actions.refreshToken()) 
//            axios(originalRequest)
//        }
//    return Promise.reject(error);
//    }
//);


ReactDOM.render(
  <Provider store={store} >
    <App/>
  </Provider>,
  document.getElementById('app')
);
