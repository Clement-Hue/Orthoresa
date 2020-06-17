import {
    combineReducers, createStore, applyMiddleware,
} from 'redux';
import { composeWithDevTools } from 'redux-devtools-extension';
import thunk, { ThunkMiddleware } from 'redux-thunk';
import authReducer from './reducers/auth';
import alerteReducer from './reducers/alerte';
import { AppActions } from './types/actions';


const rootReducer = combineReducers({
    authReducer,
    alerteReducer,
});

const store = createStore(rootReducer, composeWithDevTools(
    applyMiddleware(thunk as ThunkMiddleware<AppState, AppActions>),
));

export type AppState = ReturnType<typeof rootReducer>

export default store;
