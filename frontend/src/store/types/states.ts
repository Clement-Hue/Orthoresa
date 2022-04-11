import {
    Patient, RendezVous, CancelledRdvData, UserType,
} from 'types';

export interface AuthState {
    isAuthenticated: boolean,
    role: UserType | null,
    isRefreshing: boolean,
}

export interface RealTimeState {
    newRdv: RendezVous | null,
    newPatient: Patient | null,
    cancelledRdv: CancelledRdvData | null
}
