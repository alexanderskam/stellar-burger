import {
    ActionCreatorWithoutPayload,
    ActionCreatorWithPayload,
    Middleware,
} from '@reduxjs/toolkit';
import { RootState } from '../store';
import { Feed } from '../../types/websocketTypes';
import { updateToken } from '../../utils/axiosConfig/requests';
import { getCookie } from '../../utils/axiosConfig/cookieMethods';

interface WsActions {
    connect: ActionCreatorWithPayload<string>;
    disconnect: ActionCreatorWithoutPayload;
    onConnecting: ActionCreatorWithoutPayload;
    onOpen: ActionCreatorWithoutPayload;
    onClose: ActionCreatorWithoutPayload;
    onError: ActionCreatorWithPayload<string>;
    onMessage: ActionCreatorWithPayload<Feed>;
}

const RECONNECT_PERIOD = 3000;

export const websocketMiddleware = (
    wsActions: WsActions,
    withToken: boolean = false
): Middleware<NonNullable<unknown>, RootState> => {
    return (store) => {
        let socket: WebSocket | null = null;
        const {
            connect,
            disconnect,
            onConnecting,
            onOpen,
            onClose,
            onError,
            onMessage,
        } = wsActions;
        let isConnected = false;
        let reconnectTimer = 0;
        let url = '';

        return (next) => {
            return (action) => {
                const { dispatch } = store;

                if (connect.match(action)) {
                    if (
                        socket &&
                        (socket.readyState === WebSocket.OPEN ||
                            socket.readyState === WebSocket.CONNECTING)
                    ) {
                        console.log(
                            'Соединение уже открыто или устанавливается'
                        );
                        next(action);
                        return;
                    }

                    console.log('Открываем соединение');
                    url = action.payload;
                    if (withToken) {
                        const tokenUrl = new URL(url);
                        const accessToken = getCookie('access-token');
                        if (accessToken) {
                            tokenUrl.searchParams.set(
                                'token',
                                accessToken!.replace('Bearer ', '')
                            );
                            socket = new WebSocket(tokenUrl);
                        } else {
                            console.log('Middleware: Нет access token');
                            return;
                        }
                    } else {
                        socket = new WebSocket(url);
                    }

                    dispatch(onConnecting());
                    console.log('Текущий readyState:', socket.readyState);

                    socket.onopen = () => {
                        console.log('Соединение установлено');
                        isConnected = true;
                        dispatch(onOpen());
                    };

                    socket.onerror = () => {
                        dispatch(onError('Error'));
                    };

                    socket.onclose = (event) => {
                        console.log('Close code:', event.code);
                        console.log('Close reason:', event.reason);
                        console.log('Was clean:', event.wasClean);
                        dispatch(onClose());
                        if (isConnected) {
                            console.log('Переподключаемся...');
                            reconnectTimer = window.setTimeout(() => {
                                dispatch(connect(url));
                            }, RECONNECT_PERIOD);
                        }
                        isConnected = false;
                    };

                    socket.onmessage = (e) => {
                        try {
                            const parsedData = JSON.parse(e.data);
                            if (
                                parsedData.message ===
                                'Invalid or missing token'
                            ) {
                                dispatch(disconnect());
                                const getFreshToken = async () => {
                                    const response = await updateToken();
                                    if (response !== 0) {
                                        const newAccessToken: string =
                                            response.accessToken;
                                        const wssUrl = new URL(url);
                                        wssUrl.searchParams.set(
                                            'token',
                                            newAccessToken.replace(
                                                'Bearer ',
                                                ''
                                            )
                                        );
                                        dispatch(connect(wssUrl.toString()));
                                    }
                                };
                                getFreshToken();
                                return;
                            }
                            dispatch(onMessage(parsedData));
                        } catch (err) {
                            dispatch(onError((err as Error).message));
                        }
                    };
                }

                if (socket && disconnect.match(action)) {
                    console.log('Останавливаем соединение');
                    console.log('До закрытия - readyState:', socket.readyState);

                    clearTimeout(reconnectTimer);
                    reconnectTimer = 0;
                    isConnected = false;

                    socket.close();
                    console.log(
                        'После close(), readyState:',
                        socket.readyState
                    );

                    setTimeout(() => {
                        console.log(
                            'Через 1 сек readyState:',
                            socket?.readyState
                        );
                    }, 1000);
                }

                next(action);
            };
        };
    };
};
