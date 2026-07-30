const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export const API_ENDPOINTS = {
    EQUIPMENT: `${API_BASE_URL}/equipment`,
    CHECK_OUT: `${API_BASE_URL}/check-out`,
    CHECK_IN: `${API_BASE_URL}/check-in`,
    TRANSACTIONS: `${API_BASE_URL}/transactions`,
};
