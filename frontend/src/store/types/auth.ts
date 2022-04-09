export interface AuthState {
    isAuthenticated: boolean,
    isDoctor: boolean,
    error?: { [key:string]:string| undefined},
    loading: boolean,
    isRefreshing: boolean,
}
