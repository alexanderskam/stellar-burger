import { Feed, WebsocketStatus } from '../../../types/websocketTypes';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { EmptyObject } from '../../../types/types';

export interface FeedState {
    status: WebsocketStatus;
    feed: Feed | EmptyObject;
    error: string | null;
}

const initialState: FeedState = {
    status: WebsocketStatus.OFFLINE,
    feed: {},
    error: null,
};

const feedSlice = createSlice({
    name: 'feed',
    initialState,
    reducers: {
        wsConnecting: (state) => {
            state.status = WebsocketStatus.CONNECTING;
        },
        wsOpen: (state) => {
            state.status = WebsocketStatus.ONLINE;
        },
        wsClose: (state) => {
            state.status = WebsocketStatus.OFFLINE;
        },
        wsError: (state, action: PayloadAction<string>) => {
            state.error = action.payload;
        },
        wsMessage: (state, action: PayloadAction<Feed>) => {
            state.feed = action.payload;
        },
    },
});

export default feedSlice.reducer;

export const { wsConnecting, wsOpen, wsClose, wsError, wsMessage } =
    feedSlice.actions;
