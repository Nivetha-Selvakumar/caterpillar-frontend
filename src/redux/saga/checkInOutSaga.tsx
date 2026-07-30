/* eslint-disable require-yield */
import { call, put, takeLeading, all, select } from "redux-saga/effects";
import axios from "axios";

import { API_ENDPOINTS } from "../endpoints/endpoints";
import * as types from "../actionTypes/checkInOutActionTypes";
import {
    fetchEquipmentSuccess,
    fetchEquipmentFailure,
    fetchTransactionsSuccess,
    fetchTransactionsFailure,
    checkoutSuccess,
    checkoutFailure,
    checkInSuccess,
    checkInFailure,
    fetchTransactionsRequest,
    fetchEquipmentRequest,
} from "../action/checkInOutAction";
import showToast from "../../common-components/toastNotification";

function* createAuthHeaders() {
    const tokenVal = localStorage.getItem("authToken");
    const user_id = localStorage.getItem("user_id");

    return {
        Authorization: tokenVal ? `Bearer ${tokenVal}` : "",
        "User-id": user_id || "",
    };
}

function* fetchEquipmentSaga(action: any): Generator<any, void, any> {
    try {
        const headers = yield call(createAuthHeaders);
        const response = yield call(
            axios.get,
            `${API_ENDPOINTS.EQUIPMENT}/${encodeURIComponent(action.payload)}`,
            {
                headers,
            }
        );

        yield put(fetchEquipmentSuccess(response?.data));
        yield put(fetchTransactionsRequest());
    } catch (error: any) {
        const errorMessage = error?.response?.data?.message || error?.message || "Unable to fetch equipment.";
        yield put(fetchEquipmentFailure(errorMessage));
        showToast(errorMessage, "error", "Equipment Lookup");
    }
}

function* fetchTransactionsSaga(): Generator<any, void, any> {
    try {
        const headers = yield call(createAuthHeaders);
        const response = yield call(axios.get, API_ENDPOINTS.TRANSACTIONS, {
            headers,
        });

        yield put(fetchTransactionsSuccess(response?.data || []));
    } catch (error: any) {
        const errorMessage = error?.response?.data?.message || error?.message || "Unable to load transactions.";
        yield put(fetchTransactionsFailure(errorMessage));
        showToast(errorMessage, "error", "Transactions");
    }
}

function* checkoutSaga(action: any): Generator<any, void, any> {
    const state = yield select((state: any) => state.checkInOut);
    const equipment = state.equipment;
    const mode = state.mode;

    if (!equipment) {
        const message = "Scan equipment QR code before checkout.";
        yield put(checkoutFailure(message));
        showToast(message, "error", "Check Out");
        return;
    }

    if (mode !== "checkout") {
        const message = "Please select Check-Out mode.";
        yield put(checkoutFailure(message));
        showToast(message, "error", "Check Out");
        return;
    }

    if (equipment.status !== "Available" && equipment.status !== "Idle") {
        const message = "This equipment is already rented and cannot be checked out.";
        yield put(checkoutFailure(message));
        showToast(message, "error", "Check Out");
        return;
    }

    const requiredFields = ["customerName", "projectSite", "checkoutDate", "returnDate", "operatorName"];
    const missingField = requiredFields.find((key) => !action.payload[key]);
    if (missingField) {
        const message = `Please complete the ${missingField} field before submitting.`;
        yield put(checkoutFailure(message));
        showToast(message, "error", "Check Out");
        return;
    }

    try {
        const headers = yield call(createAuthHeaders);
        const requestBody = {
            equipmentId: equipment.id,
            equipmentName: equipment.name,
            customerName: action.payload.customerName,
            projectSite: action.payload.projectSite,
            checkoutDate: action.payload.checkoutDate,
            returnDate: action.payload.returnDate,
            operatorName: action.payload.operatorName,
            purpose: action.payload.purpose,
            notes: action.payload.notes,
        };

        const response = yield call(axios.post, API_ENDPOINTS.CHECK_OUT, requestBody, {
            headers,
        });

        yield put(checkoutSuccess(response?.data || requestBody));
        showToast("Equipment checked out successfully.", "success", "Check Out");
        yield put(fetchEquipmentRequest(equipment.id));
        yield put(fetchTransactionsRequest());
    } catch (error: any) {
        const errorMessage = error?.response?.data?.message || error?.message || "Unable to complete check out.";
        yield put(checkoutFailure(errorMessage));
        showToast(errorMessage, "error", "Check Out");
    }
}

function* checkInSaga(action: any): Generator<any, void, any> {
    const state = yield select((state: any) => state.checkInOut);
    const equipment = state.equipment;
    const mode = state.mode;

    if (!equipment) {
        const message = "Scan equipment QR code before check-in.";
        yield put(checkInFailure(message));
        showToast(message, "error", "Check In");
        return;
    }

    if (mode !== "checkin") {
        const message = "Please select Check-In mode.";
        yield put(checkInFailure(message));
        showToast(message, "error", "Check In");
        return;
    }

    if (equipment.status === "Available") {
        const message = "This equipment is not currently checked out.";
        yield put(checkInFailure(message));
        showToast(message, "error", "Check In");
        return;
    }

    const requiredFields = ["operatorName"];
    const missingField = requiredFields.find((key) => !action.payload[key]);
    if (missingField) {
        const message = `Please complete the ${missingField} field before submitting.`;
        yield put(checkInFailure(message));
        showToast(message, "error", "Check In");
        return;
    }

    try {
        const headers = yield call(createAuthHeaders);
        const requestBody = {
            equipmentId: equipment.id,
            equipmentName: equipment.name,
            operatorName: action.payload.operatorName,
            notes: action.payload.notes,
        };

        const response = yield call(axios.post, API_ENDPOINTS.CHECK_IN, requestBody, {
            headers,
        });

        yield put(checkInSuccess(response?.data || requestBody));
        showToast("Equipment checked in successfully.", "success", "Check In");
        yield put(fetchEquipmentRequest(equipment.id));
        yield put(fetchTransactionsRequest());
    } catch (error: any) {
        const errorMessage = error?.response?.data?.message || error?.message || "Unable to complete check in.";
        yield put(checkInFailure(errorMessage));
        showToast(errorMessage, "error", "Check In");
    }
}

export function* watchCheckInOut() {
    yield all([
        takeLeading(types.EQUIPMENT_FETCH_REQUEST, fetchEquipmentSaga),
        takeLeading(types.TRANSACTIONS_FETCH_REQUEST, fetchTransactionsSaga),
        takeLeading(types.CHECKOUT_REQUEST, checkoutSaga),
        takeLeading(types.CHECKIN_REQUEST, checkInSaga),
    ]);
}
