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

const personalFeedSlice = createSlice({
    name: 'personal_feed',
    initialState,
    reducers: {
        pwsConnecting: (state) => {
            state.status = WebsocketStatus.CONNECTING;
        },
        pwsOpen: (state) => {
            state.status = WebsocketStatus.ONLINE;
        },
        pwsClose: (state) => {
            state.status = WebsocketStatus.OFFLINE;
        },
        pwsError: (state, action: PayloadAction<string>) => {
            state.error = action.payload;
        },
        pwsMessage: (state, action: PayloadAction<Feed>) => {
            state.feed = action.payload;
        },
    },
});

export default personalFeedSlice.reducer;

export const { pwsConnecting, pwsOpen, pwsClose, pwsError, pwsMessage } =
    personalFeedSlice.actions;
