import { CounterState } from 'store/types/states';
import { AppActions, CounterAction, RealTimeAction } from 'store/types/actions';
import { isNewRdv } from 'utils';

const initialState: CounterState = {
    newPatientList: [],
    newRdvList: [],
};

/**
 * Add an element to a list if the element doesn't already exist in the list
 * @param array list of event
 * @param el event which has an id
 */
function addToListIfNotExist(array: any[], el: any) {
    if (!array.some((e) => e.id === el.id)) {
        return [...array, el];
    }
    return array;
}

// eslint-disable-next-line default-param-last
const counterReducer = (state = initialState, actions: AppActions): CounterState => {
    if (actions.type === CounterAction.SET_NEW_RDV_LIST) {
        return { ...state, newRdvList: actions.payload.filter((rdv) => isNewRdv(rdv)) };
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
            ...state, newPatientList: addToListIfNotExist(state.newPatientList, actions.payload),
        };
    }
    if (actions.type === RealTimeAction.NEW_RDV
        || (actions.type === CounterAction.UPDATE_RDV && isNewRdv(actions.payload))
    ) {
        return {
            ...state, newRdvList: addToListIfNotExist(state.newRdvList, actions.payload),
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
