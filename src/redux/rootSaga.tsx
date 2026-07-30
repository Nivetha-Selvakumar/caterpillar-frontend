import { all } from "redux-saga/effects";
import { watchCheckInOut } from "./saga/checkInOutSaga";

export default function* rootSaga() {
    yield all([
        watchCheckInOut(),
    ]);
}