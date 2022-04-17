import { CounterState } from 'store/types/states';
import { AppActions, CounterAction, RealTimeAction } from 'store/types/actions';
import { isNewRdv } from 'utils';

const initialState: CounterState = {
    newPatientList: [],
    newRdvList: [],
};

/**
 * Add an element to a list if the element doesn't already exist in the list
 * @param array list of id
 * @param id the id to add to the array
 */
function addToListIfNotExist(array: number[], id: number) {
    if (!array.some((i) => i === id)) {
        return [...array, id];
    }
    return array;
}

// eslint-disable-next-line default-param-last
const counterReducer = (state = initialState, actions: AppActions): CounterState => {
    if (actions.type === CounterAction.SET_NEW_RDV_LIST) {
        return {
            ...state,
            newRdvList: actions.payload.filter((rdv) => isNewRdv(rdv))
                .map((rdv) => rdv.id),
        };
    }
    if (actions.type === CounterAction.SET_NEW_PATIENT_LIST) {
        return { ...state, newPatientList: actions.payload.map((pat) => pat.id) };
    }
    if (actions.type === CounterAction.ACTIVATE_PATIENT) {
        return {
            ...state,
            newPatientList: state.newPatientList
                .filter((id) => id !== actions.payload.id),
        };
    }
    if (actions.type === RealTimeAction.NEW_PATIENT) {
        return {
            ...state, newPatientList: addToListIfNotExist(state.newPatientList, actions.payload.id),
        };
    }
    if (actions.type === RealTimeAction.NEW_RDV
        || (actions.type === CounterAction.UPDATE_RDV && isNewRdv(actions.payload))
    ) {
        return {
            ...state, newRdvList: addToListIfNotExist(state.newRdvList, actions.payload.id),
        };
    }
    if (actions.type === RealTimeAction.CANCELLED_RDV || actions.type === CounterAction.DELETE_RDV
        || (actions.type === CounterAction.UPDATE_RDV && !isNewRdv(actions.payload))
    ) {
        return {
            ...state,
            newRdvList: state.newRdvList.filter(
                (id) => id !== actions.payload.id,
            ),
        };
    }
    return state;
};

export default counterReducer;
