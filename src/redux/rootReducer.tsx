import { combineReducers } from "redux";
import checkInOutReducer from "./reducer/checkInOutReducer";

const rootReducer = combineReducers({
    checkInOut: checkInOutReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;