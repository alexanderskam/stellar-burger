import { deleteCookie, getCookie, setCookie } from './cookieMethods.js';
import { api } from './index.js';

export const registration = async (email, password, name) => {
    try {
        console.log('Регистрация...');
        const response = await api.post('/auth/register', {
            email,
            password,
            name,
        });
        console.log(response.data);
        setCookie('access-token', response.data.accessToken, 100);
        setCookie('refresh-token', response.data.refreshToken, 86400);
        return response.data.user;
    } catch (error) {
        console.log('Ошибка регистрации');
        console.log(error.message);
        throw error;
    }
};

export const updateToken = async () => {
    try {
        console.log('Обновление access token...');
        const refreshToken = getCookie('refresh-token');
        if (!refreshToken) {
            throw new Error('Нет refresh token');
        }
        const response = await api.post('/auth/token', {
            token: refreshToken,
        });
        console.log(response.data);
        setCookie('access-token', response.data.accessToken, 100);
        setCookie('refresh-token', response.data.refreshToken, 86400);
        return response.data;
    } catch (error) {
        console.log('Ошибка обновления access token');
        console.log(error.message);
        return 0;
    }
};

export const login = async (email, password) => {
    try {
        console.log('Логин...');
        const response = await api.post('/auth/login', { email, password });
        console.log(response.data);
        setCookie('access-token', response.data.accessToken, 100);
        setCookie('refresh-token', response.data.refreshToken, 86400);
        return response.data.user;
    } catch (error) {
        console.log('Ошибка логина');
        console.log(error.message);
        throw error;
    }
};

export const getUser = async () => {
    try {
        console.log('Получение данных...');
        const response = await api.get('/auth/user');
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.log('Ошибка получения данных');
        console.log(error.message);
        return { success: false };
    }
};

export const editUser = async (
    email = 'default',
    name = 'default',
    password = 'default'
) => {
    try {
        console.log('Изменение данных...');
        let response = null;
        if (password === '') {
            response = await api.patch('/auth/user', {
                email,
                name,
            });
        } else {
            response = await api.patch('/auth/user', {
                email,
                name,
                password,
            });
        }
        console.log(response.data);
        return response.data.user;
    } catch (error) {
        console.log('Ошибка изменения данных');
        console.log(error.message);
    }
};

export const logout = async () => {
    try {
        console.log('Логаут...');
        const response = await api.post('/auth/logout', {
            token: getCookie('refresh-token'),
        });
        console.log(response.data);
        deleteCookie('access-token');
        deleteCookie('refresh-token');
    } catch (error) {
        console.log('Ошибка логаута');
        console.log(error.message);
    }
};

export const forgotPassword = async (email) => {
    try {
        console.log('Запрос письма с кодом...');
        const response = await api.post('/password-reset', { email: email });
        console.log('Письмо отправлено');
        return response.data;
    } catch (error) {
        console.log('Ошибка отправки письма: ', error.message);
        throw error;
    }
};

export const resetPassword = async (form) => {
    const { code, password } = form;
    try {
        console.log('Попытка обновления пароля...');
        const response = await api.post('/password-reset/reset', {
            token: code,
            password: password,
        });
        console.log('Пароль обновлен');
        return response.data;
    } catch (error) {
        console.log('Ошибка обновления пароля: ', error.message);
        throw error;
    }
};
