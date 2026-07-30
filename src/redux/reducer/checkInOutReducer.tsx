import * as types from "../actionTypes/checkInOutActionTypes";

const initialState = {
    mode: "checkout" as "checkout" | "checkin",
    equipment: null as null | any,
    loading: false,
    error: null as null | string,
    transactions: [] as any[],
    scanStatus: "idle" as "idle" | "scanning" | "success" | "failure",
    form: {
        customerName: "",
        projectSite: "",
        checkoutDate: "",
        returnDate: "",
        operatorName: "",
        purpose: "",
        notes: "",
    },
};

const checkInOutReducer = (state = initialState, action: any) => {
    switch (action.type) {
        case types.CHECKIN_CHECKOUT_MODE_SET:
            return {
                ...state,
                mode: action.payload,
                error: null,
            };
        case types.EQUIPMENT_FETCH_REQUEST:
        case types.TRANSACTIONS_FETCH_REQUEST:
        case types.CHECKOUT_REQUEST:
        case types.CHECKIN_REQUEST:
            return {
                ...state,
                loading: true,
                error: null,
            };
        case types.EQUIPMENT_FETCH_SUCCESS:
            return {
                ...state,
                loading: false,
                equipment: action.payload,
                scanStatus: "success",
                error: null,
            };
        case types.EQUIPMENT_FETCH_FAILURE:
            return {
                ...state,
                loading: false,
                equipment: null,
                scanStatus: "failure",
                error: action.payload,
            };
        case types.TRANSACTIONS_FETCH_SUCCESS:
            return {
                ...state,
                loading: false,
                transactions: action.payload,
                error: null,
            };
        case types.TRANSACTIONS_FETCH_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
        case types.CHECKOUT_SUCCESS:
            return {
                ...state,
                loading: false,
                equipment: action.payload.equipment || state.equipment,
                transactions: [
                    {
                        id: `TXN-${Date.now()}`,
                        equipmentId: action.payload.equipmentId,
                        equipment: action.payload.equipmentName || state.equipment?.name || action.payload.equipmentId,
                        customer: action.payload.customerName || "Unknown",
                        action: "Check Out",
                        date: new Date().toLocaleString(),
                        status: "Active",
                    },
                    ...state.transactions,
                ],
                error: null,
            };
        case types.CHECKIN_SUCCESS:
            return {
                ...state,
                loading: false,
                equipment: action.payload.equipment || state.equipment,
                transactions: [
                    {
                        id: `TXN-${Date.now()}`,
                        equipmentId: action.payload.equipmentId,
                        equipment: action.payload.equipmentName || state.equipment?.name || action.payload.equipmentId,
                        customer: action.payload.customerName || "Unknown",
                        action: "Check In",
                        date: new Date().toLocaleString(),
                        status: "Completed",
                    },
                    ...state.transactions,
                ],
                error: null,
            };
        case types.CHECKOUT_FAILURE:
        case types.CHECKIN_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
        case types.RENTAL_FORM_UPDATE_FIELD:
            return {
                ...state,
                form: {
                    ...state.form,
                    [action.payload.field]: action.payload.value,
                },
            };
        case types.RENTAL_FORM_CLEAR:
            return {
                ...state,
                form: initialState.form,
            };
        case types.SCAN_STATUS_UPDATE:
            return {
                ...state,
                scanStatus: action.payload,
            };
        default:
            return state;
    }
};

export default checkInOutReducer;
