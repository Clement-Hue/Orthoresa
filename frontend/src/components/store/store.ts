import {
    combineReducers, createStore, applyMiddleware,
} from 'redux';
import { composeWithDevTools } from 'redux-devtools-extension';
import thunk from 'redux-thunk';
import authReducer from './reducers/auth';
import alerteReducer from './reducers/alerte';


const rootReducer = combineReducers({
    authReducer,
    alerteReducer,
});

const store = createStore(rootReducer, composeWithDevTools(
    applyMiddleware(thunk),
));

export default store;
