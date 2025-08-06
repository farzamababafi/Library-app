import { configureStore, combineReducers } from "@reduxjs/toolkit";
import cardReducer from "./slices/cardSlice";
import storage from "redux-persist/lib/storage"; // defaults to localStorage for web

import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
// Combine reducers
const rootReducer = combineReducers({
  card: cardReducer,
});
// Configure persistence
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["card"], // only persist the "card" slice
};

// Wrap the root reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);
// Create the store with persist-aware reducer
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Required for redux-persist to work without warnings
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
/*
export const store = configureStore({
  //The key (card) in the reducer object is the name of the state slice in the global store.
  reducer: {
    card: cardReducer,
    //state.card = cardSlice.initialState
    //	Functions inside cartSlice that update state.cart
  },
});

console.log(store)
{
  dispatch: function dispatch(action) { ... },
  getState: function getState() { ... },
  subscribe: function subscribe(listener) { ... },
  replaceReducer: function replaceReducer(nextReducer) { ... },
  [Symbol.observable]: function observable() { ... }
}
  */

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
