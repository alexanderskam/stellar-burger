import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface IUserSlice {
    userName: string;
    email: string;
    password: string;
}

interface ISetUserPayload {
    email: string;
    name: string;
    password: string;
}

const initialState: IUserSlice = {
    userName: '',
    email: '',
    password: '',
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<ISetUserPayload>) => {
            state.email = action.payload.email;
            state.userName = action.payload.name;
        },
        logoutUser: (state) => {
            state.email = '';
            state.password = '';
            state.userName = '';
        },
    },
});

export default userSlice.reducer;
export const { setUser, logoutUser } = userSlice.actions;
