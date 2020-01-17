import React from 'react';
import ReactDOM from 'react-dom';
import App from './components/App';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./css/base.css";
import axios from 'axios';
import {createStore,compose,applyMiddleware} from 'redux';
import reducer from "./components/store/reducers/auth";
import {Provider} from 'react-redux';
import thunk from 'react-thunk';

axios.defaults.withCredentials = true;
axios.defaults.xsrfCookieName = 'csrftoken'
axios.defaults.xsrfHeaderName = "X-CSRFTOKEN"

const composeEnhances = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose

const store = createStore(reducer,composeEnhances(
  applyMiddleware(thunk)
))

const app = (
 <Provider store={store} >
   <App/>
 </Provider>
)

ReactDOM.render(
  <App />,
  document.getElementById('app')
);
