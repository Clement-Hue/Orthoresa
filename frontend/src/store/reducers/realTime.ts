import { RealTimeState } from 'store/types/states';
import { RealTimeAction, RealTimeActionType } from 'store/types/actions';

const initialState: RealTimeState = {
    newPatient: null,
    newRdv: null,
    cancelledRdv: null,
};

// eslint-disable-next-line default-param-last
const realTimeReducer = (state = initialState, action: RealTimeActionType): RealTimeState => {
    switch (action.type) {
    case RealTimeAction.NEW_RDV:
        return {
            ...state, newRdv: action.payload,
        };
    case RealTimeAction.NEW_PATIENT:
        return {
            ...state, newPatient: action.payload,
        };
    case RealTimeAction.CANCELLED_RDV:
        return {
            ...state, cancelledRdv: action.payload,
        };
    default:
        return state;
    }
};

export default realTimeReducer;
