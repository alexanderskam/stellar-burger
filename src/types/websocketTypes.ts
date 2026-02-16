export enum WebsocketStatus {
    CONNECTING = 'CONNECTING...',
    ONLINE = 'ONLINE',
    OFFLINE = 'OFFLINE',
}

export enum FeedActionType {
    DATA = 'data',
    INSERT = 'insert',
    DELETE = 'delete',
    UPDATE = 'update',
    MOVE = 'move',
}

export interface FeedComponent {
    ingredients: string[];
    name: string;
    _id: string;
    status: 'created' | 'pending' | 'done';
    number: number;
    createdAt: string;
    updatedAt: string;
}

export interface Feed {
    success: boolean;
    orders: FeedComponent[];
    total: number;
    totalToday: number;
}

export interface Data {
    type: FeedActionType.DATA;
    data: Feed;
}

export type FeedAction = Data;

export type FeedActions = FeedAction[];
