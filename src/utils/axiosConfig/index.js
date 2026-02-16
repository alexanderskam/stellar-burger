import axios from 'axios';
import { getCookie, setCookie, deleteCookie } from './cookieMethods.js';

export const BASE_URL = 'https://norma.education-services.ru/api';

export const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
    const accessToken = getCookie('access-token');
    if (accessToken) {
        config.headers.Authorization = accessToken;
        return config;
    } else {
        return config;
    }
});

api.interceptors.response.use(
    (config) => config,
    async (error) => {
        const originalRequest = error.config;
        if (
            error.response.status === 401 &&
            !error.config._isRetry &&
            getCookie('refresh-token')
        ) {
            try {
                console.log('Пересоздание access token...');
                originalRequest._isRetry = true;
                const response = await axios.post(`${BASE_URL}/auth/token`, {
                    token: getCookie('refresh-token'),
                });
                setCookie('access-token', response.data.accessToken, 900);
                setCookie('refresh-token', response.data.refreshToken, 86400);
                return api.request(originalRequest);
            } catch (error) {
                console.log(
                    'Пользователь не авторизован - не удалось обновить токен'
                );
                deleteCookie('access-token');
                deleteCookie('refresh-token');
                throw error;
            }
        } else {
            console.log('Пользователь не авторизован - нет refresh token');
            throw error;
        }
    }
);
