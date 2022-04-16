import { CounterState } from 'store/types/states';
import { AppActions, CounterAction, RealTimeAction } from 'store/types/actions';
import { isNewRdv } from 'utils';

const initialState: CounterState = {
    newPatientList: [],
    newRdvList: [],
};

// eslint-disable-next-line default-param-last
const counterReducer = (state = initialState, actions: AppActions): CounterState => {
    if (actions.type === CounterAction.SET_NEW_RDV_LIST) {
        return { ...state, newRdvList: actions.payload };
    }
    if (actions.type === CounterAction.SET_NEW_PATIENT_LIST) {
        return { ...state, newPatientList: actions.payload };
    }
    if (actions.type === CounterAction.ACTIVATE_PATIENT) {
        return {
            ...state,
            newPatientList: state.newPatientList
                .filter((p) => p.id !== actions.payload.id),
        };
    }
    if (actions.type === RealTimeAction.NEW_PATIENT) {
        return {
            ...state, newPatientList: [...state.newPatientList, actions.payload],
        };
    }
    if (actions.type === RealTimeAction.NEW_RDV) {
        return {
            ...state, newRdvList: [...state.newRdvList, actions.payload],
        };
    }
    if (actions.type === RealTimeAction.CANCELLED_RDV || actions.type === CounterAction.DELETE_RDV
        || (actions.type === CounterAction.UPDATE_RDV && !isNewRdv(actions.payload))
    ) {
        return {
            ...state,
            newRdvList: state.newRdvList.filter(
                (r) => r.id !== actions.payload.id,
            ),
        };
    }
    return state;
};

export default counterReducer;
