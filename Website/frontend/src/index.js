import React from 'react';
import ReactDOM from 'react-dom';
import App from './components/App';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./css/base.css";
import store from "./components/store/store";
import { Provider } from 'react-redux';


ReactDOM.render(
  <Provider store={store} >
    <App/>
  </Provider>,
  document.getElementById('app')
);
