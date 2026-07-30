import * as types from "../actionTypes/checkInOutActionTypes";

export const setCheckInOutMode = (mode: "checkin" | "checkout") => ({
    type: types.CHECKIN_CHECKOUT_MODE_SET,
    payload: mode,
});

export const fetchEquipmentRequest = (equipmentId: string) => ({
    type: types.EQUIPMENT_FETCH_REQUEST,
    payload: equipmentId,
});

export const fetchEquipmentSuccess = (data: any) => ({
    type: types.EQUIPMENT_FETCH_SUCCESS,
    payload: data,
});

export const fetchEquipmentFailure = (error: any) => ({
    type: types.EQUIPMENT_FETCH_FAILURE,
    payload: error,
});

export const fetchTransactionsRequest = () => ({
    type: types.TRANSACTIONS_FETCH_REQUEST,
});

export const fetchTransactionsSuccess = (data: any[]) => ({
    type: types.TRANSACTIONS_FETCH_SUCCESS,
    payload: data,
});

export const fetchTransactionsFailure = (error: any) => ({
    type: types.TRANSACTIONS_FETCH_FAILURE,
    payload: error,
});

export const checkoutRequest = (payload: any) => ({
    type: types.CHECKOUT_REQUEST,
    payload,
});

export const checkoutSuccess = (data: any) => ({
    type: types.CHECKOUT_SUCCESS,
    payload: data,
});

export const checkoutFailure = (error: any) => ({
    type: types.CHECKOUT_FAILURE,
    payload: error,
});

export const checkInRequest = (payload: any) => ({
    type: types.CHECKIN_REQUEST,
    payload,
});

export const checkInSuccess = (data: any) => ({
    type: types.CHECKIN_SUCCESS,
    payload: data,
});

export const checkInFailure = (error: any) => ({
    type: types.CHECKIN_FAILURE,
    payload: error,
});

export const updateRentalFormField = (field: string, value: any) => ({
    type: types.RENTAL_FORM_UPDATE_FIELD,
    payload: { field, value },
});

export const clearRentalForm = () => ({
    type: types.RENTAL_FORM_CLEAR,
});

export const setScanStatus = (status: string) => ({
    type: types.SCAN_STATUS_UPDATE,
    payload: status,
});
