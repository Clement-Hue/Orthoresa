import {
    combineReducers, createStore, applyMiddleware,
} from 'redux';
import { composeWithDevTools } from 'redux-devtools-extension';
import thunk, { ThunkMiddleware } from 'redux-thunk';
import { useDispatch } from 'react-redux';
import realTimeReducer from 'store/reducers/realTime';
import counterReducer from 'store/reducers/counter';
import authReducer from './reducers/auth';
import { AppActions } from './types/actions';

export const rootReducer = combineReducers({
    auth: authReducer,
    realTime: realTimeReducer,
    counter: counterReducer,
});

export const storeMiddlewares = applyMiddleware(thunk as ThunkMiddleware<AppState, AppActions>);

export type AppState = ReturnType<typeof rootReducer>

const store = createStore(rootReducer, composeWithDevTools(storeMiddlewares));

type AppDispatch = typeof store.dispatch
export const useAppDispatch = () => useDispatch<AppDispatch>();
export default store;
