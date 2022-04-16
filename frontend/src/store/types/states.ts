import {
    Patient, RendezVous, CancelledRdvData, UserType,
} from 'types';

export interface AuthState {
    role: UserType | null,
    isRefreshing: boolean
}

export interface RealTimeState {
    newRdv: RendezVous | null,
    newPatient: Patient | null,
    cancelledRdv: CancelledRdvData | null
}

export interface CounterState {
    newRdvList: RendezVous[]
    newPatientList: Patient[]
}
