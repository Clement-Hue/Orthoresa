/* eslint-disable no-param-reassign */
import axios, { AxiosError } from 'axios';
import createAuthRefreshInterceptor from 'axios-auth-refresh';
import store from './store/store';
import TokenStorage from './store/tokenStorage';
import * as actions from '#actions/auth';


const axiosAuth = axios.create({
    withCredentials: true,
});

// Permet de se connecter à l'api en development
if (process.env.NODE_ENV === 'development') {
    axiosAuth.defaults.baseURL = process.env.REACT_APP_BASE_URL;
}

/**
 * Intercepte les requếte pour y mettre le token
 */
axiosAuth.interceptors.request.use(
    (config) => {
        const token = TokenStorage.getToken();
        config.headers.Authorization = `Bearer ${token}`;
        return config;
    }, (error) => {
        Promise.reject(error);
    },
);


/**
 * Essaye d'obtenir le nouveau token gràce au refresh token
 * Si le refresh token est invalide, l'utilisateur est déconnecté
 * @param {*} failedRequest Requête échoué à retry
 */
const refreshAuthLogic = (failedRequest: AxiosError) => axios.post('/auth/jwt/refresh/', {
    refresh: TokenStorage.getRefreshToken(),
}).then((response) => {
    const { access } = response.data;
    TokenStorage.storeToken(access);
    failedRequest.response!.config.headers.Authorization = `Bearer ${TokenStorage.getToken()}`;
    return Promise.resolve();
}).catch(() => {
    store.dispatch(actions.logout());
    return Promise.reject();
});

createAuthRefreshInterceptor(axiosAuth, refreshAuthLogic, {
    skipWhileRefreshing: false, // default: true
});


export default axiosAuth;
