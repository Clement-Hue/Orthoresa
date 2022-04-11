import {
    combineReducers, createStore, applyMiddleware,
} from 'redux';
import { composeWithDevTools } from 'redux-devtools-extension';
import thunk, { ThunkMiddleware } from 'redux-thunk';
import { useDispatch } from 'react-redux';
import realTimeReducer from 'store/reducers/realTime';
import authReducer from './reducers/auth';
import { AppActions } from './types/actions';

const rootReducer = combineReducers({
    auth: authReducer,
    realTime: realTimeReducer,
});

export type AppState = ReturnType<typeof rootReducer>

const store = createStore(rootReducer, composeWithDevTools(
    applyMiddleware(thunk as ThunkMiddleware<AppState, AppActions>),
));

type AppDispatch = typeof store.dispatch
export const useAppDispatch = () => useDispatch<AppDispatch>();
export default store;
