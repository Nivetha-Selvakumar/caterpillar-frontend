// import { configureStore } from "@reduxjs/toolkit";
// import createSagaMiddleware from "redux-saga";
// import rootSaga from "./rootSaga";
// import rootReducer from "./rootReducer";

// const sagaMiddleware = createSagaMiddleware();

// const store = configureStore({
//   reducer: rootReducer,
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware({
//       thunk: false,
//       // serializableCheck: {
//       //   ignoredActions: ["CAREER_APPLY_REQUEST"],
//       //   ignoredActionPaths: ["meta.resume"],
//       // },
//       serializableCheck: false,
//     }).concat(sagaMiddleware),
// });

// sagaMiddleware.run(rootSaga);

// export default store;
