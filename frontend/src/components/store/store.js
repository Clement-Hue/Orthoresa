import authReducer from "./reducers/auth";
import alerteReducer from "./reducers/alerte";
import { combineReducers ,createStore, compose, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';


const composeEnhances = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const rootReducer = combineReducers({
    authReducer,
    alerteReducer
});

const store = createStore(rootReducer, composeEnhances(
    applyMiddleware(thunk)
));

export default store;