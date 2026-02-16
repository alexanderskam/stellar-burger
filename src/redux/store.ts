import { combineReducers, configureStore } from '@reduxjs/toolkit';
import ingredientReducer from './slices/ingredientsSlice';
import constructorReducer from './slices/constructorSlice';
import modalReducer from './slices/modalSlice';
import userReducer from './slices/userSlice';
import resetReducer from './slices/resetSlice';
import feedReducer, {
    wsClose,
    wsConnecting,
    wsError,
    wsMessage,
    wsOpen,
} from './slices/feed/feedSlice';
import { websocketMiddleware } from './middlewares/websocketMiddleware';
import {
    wsConnect,
    wsConnectToken,
    wsDisconnect,
    wsDisconnectToken,
} from './slices/feed/extraActions';
import personalFeedReducer, {
    pwsClose,
    pwsConnecting,
    pwsError,
    pwsMessage,
    pwsOpen,
} from './slices/feed/personalFeedSlice';

const feedMiddleware = websocketMiddleware({
    connect: wsConnect,
    disconnect: wsDisconnect,
    onConnecting: wsConnecting,
    onOpen: wsOpen,
    onClose: wsClose,
    onError: wsError,
    onMessage: wsMessage,
});

const personalFeedMiddleware = websocketMiddleware(
    {
        connect: wsConnectToken,
        disconnect: wsDisconnectToken,
        onConnecting: pwsConnecting,
        onOpen: pwsOpen,
        onClose: pwsClose,
        onError: pwsError,
        onMessage: pwsMessage,
    },
    true
);

const rootReducer = combineReducers({
    ingredients: ingredientReducer,
    bConstructor: constructorReducer,
    modal: modalReducer,
    user: userReducer,
    reset: resetReducer,
    feed: feedReducer,
    personal_feed: personalFeedReducer,
});

const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware()
            .concat(feedMiddleware)
            .concat(personalFeedMiddleware);
    },
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
export default store;
