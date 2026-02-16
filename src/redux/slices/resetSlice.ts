import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface IResetSlice {
    canBeOpened: boolean;
}

const initialState: IResetSlice = {
    canBeOpened: false,
};

const resetSlice = createSlice({
    name: 'reset',
    initialState,
    reducers: {
        setCanBeOpened: (state, action: PayloadAction<boolean>) => {
            state.canBeOpened = action.payload;
        },
    },
});

export default resetSlice.reducer;

export const { setCanBeOpened } = resetSlice.actions;
