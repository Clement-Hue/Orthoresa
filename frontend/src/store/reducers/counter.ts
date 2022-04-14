import { CounterState } from 'store/types/states';
import { AppActions, CounterAction } from 'store/types/actions';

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
    return state;
};

export default counterReducer;
