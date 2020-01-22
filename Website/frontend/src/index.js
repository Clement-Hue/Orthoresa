import React from 'react';
import ReactDOM from 'react-dom';
import App from './components/App';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./css/base.css";
import axios from 'axios';
import store from "./components/store/store";
import { Provider } from 'react-redux';
import TokenStorage from "./components/store/tokenStorage"
import * as actions from "./components/store/actions/auth"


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

/* Gére le token et le refresh token */
axios.interceptors.response.use( (response) => {
    // Return a successful response back to the calling service
    return response;
  }, (error) => {
    // Return any error which is not due to authentication back to the calling service
    if (error.response.status !== 401) {
      return new Promise((resolve, reject) => {
        reject(error);
      });
    }

    // Logout user if token refresh didn't work or user is disabled
    if (error.config.url == '/auth/token/refresh/' ) {
        store.dispatch(actions.logout())
      return new Promise((resolve, reject) => {
        reject(error);
      });
    }

    // Try request again with new token
    return TokenStorage.getNewToken() 
    .then(token => {
        const config = error.config;
        config.headers['Authorization'] = `Bearer ${token}`;

        return new Promise((resolve, reject) => {
          axios.request(config).then(response => {
            resolve(response);
          }).catch((error) => {
            reject(error);
          })
        });
    })
        // New request with new token
      .catch((error) => {
      	Promise.reject(error);
      });
  });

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
//     var originalRequest = config
//     if (status == 401 && data.code === "token_not_valid"){
//        store.dispatch(actions.refreshToken(originalRequest)) 
//        return axios.request(originalRequest)
//     } 
//    return Promise.reject(error);
//    }
//)
       

ReactDOM.render(
  <Provider store={store} >
    <App/>
  </Provider>,
  document.getElementById('app')
);
