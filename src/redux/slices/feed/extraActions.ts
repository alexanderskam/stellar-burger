import { createAction } from '@reduxjs/toolkit';

export enum FeedActionTypes {
    FEED_CONNECT = 'FEED_CONNECT',
    FEED_DISCONNECT = 'FEED_DISCONNECT',
    FEED_CONNECT_TOKEN = 'FEED_CONNECT_TOKEN',
    FEED_DISCONNECT_TOKEN = 'FEED_DISCONNECT_TOKEN',
}

export const wsConnect = createAction<string, FeedActionTypes.FEED_CONNECT>(
    FeedActionTypes.FEED_CONNECT
);
export const wsDisconnect = createAction(FeedActionTypes.FEED_DISCONNECT);

export const wsConnectToken = createAction<
    string,
    FeedActionTypes.FEED_CONNECT_TOKEN
>(FeedActionTypes.FEED_CONNECT_TOKEN);

export const wsDisconnectToken = createAction(
    FeedActionTypes.FEED_DISCONNECT_TOKEN
);
