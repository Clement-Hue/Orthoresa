import axios from 'axios';
import store from "./store/store";
import TokenStorage from "./store/tokenStorage"
import * as actions from "./store/actions/auth"
import createAuthRefreshInterceptor from 'axios-auth-refresh';


const BASE_URL = "http://localhost:8000/"  // à changer en production

const axiosAuth = axios.create({
    //baseURL:  BASE_URL,
    withCredentials: true
})


/**
 * Intercepte les requếte pour y mettre le token
 */
axiosAuth.interceptors.request.use( 
    config => {
        const token = TokenStorage.getToken()
        config.headers.Authorization =  `Bearer ${token}`;
        return config;
    }, error => {
        Promise.reject(error)
  },
);


/**
 * Essaye d'obtenir le nouveau token gràce au refresh token
 * Si le refresh token est invalide, l'utilisateur est déconnecté 
 * @param {*} failedRequest Requête échoué à retry
 */
const refreshAuthLogic = failedRequest => axios.post('/auth/jwt/refresh/',{
    'refresh': TokenStorage.getRefreshToken()
    }).then(response => {
        TokenStorage.storeToken(response.data.access)
        failedRequest.response.config.headers['Authorization'] = 'Bearer ' + TokenStorage.getToken()
        return Promise.resolve();
    }).catch(error => {
        store.dispatch(actions.logout())
        return Promise.reject()
});

createAuthRefreshInterceptor(axiosAuth, refreshAuthLogic,  {
  skipWhileRefreshing: false // default: true
});


export default axiosAuth;