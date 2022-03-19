export interface AuthState {
    isAuthenticated: boolean,
    isOrtho: boolean,
    error?: { [key:string]:string| undefined},
    loading: boolean,
    isRefreshing: boolean,
}
