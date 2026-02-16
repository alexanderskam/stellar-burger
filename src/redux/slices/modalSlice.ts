import {
    createSlice,
    createAsyncThunk,
    SerializedError,
    PayloadAction,
} from '@reduxjs/toolkit';
import axios from 'axios';
import {
    ErrorMessage,
    IIngredient,
    IIngredientWithNID,
    Order,
    OrderInfo,
} from '../../types/types';
import { BASE_URL } from '../../utils/constants';
import { getCookie } from '../../utils/axiosConfig/cookieMethods';
import { api } from '../../utils/axiosConfig';

interface IState {
    type: 'ingredient' | 'error' | 'order' | 'order-info' | '';
    content: EmptyObject | IIngredient | Order | ErrorMessage | OrderInfo;
    isOpen: boolean;
    loadingContent: boolean;
    error: null | SerializedError;
    authProblem: string;
}

type EmptyObject = {
    [K in any]: never;
};

const initialState: IState = {
    type: '',
    content: {},
    isOpen: false,
    loadingContent: false,
    error: null,
    authProblem: '',
};

export const setOrder = createAsyncThunk(
    'modal/addOrder',
    async (idArray: IIngredientWithNID[]): Promise<Order> => {
        const ingredients: string[] = [];
        idArray.forEach((ingredient) => {
            if (!ingredients.includes(ingredient._id)) {
                ingredients.push(ingredient._id);
            }
        });
        try {
            const response = await api.post(`https://${BASE_URL}/api/orders`, {
                ingredients,
            });
            return response.data;
        } catch (error) {
            console.log('Error fetching order');
            throw error;
        }
    }
);

const modalSlice = createSlice({
    name: 'modal',
    initialState,
    reducers: {
        setIngredient: (state, action: PayloadAction<IIngredient>) => {
            state.content = action.payload;
            state.type = 'ingredient';
        },
        openModal: (state) => {
            state.isOpen = true;
        },
        closeModal: (state) => {
            state.content = {};
            state.type = '';
            state.isOpen = false;
        },
        setAuthProblemMessage: (state, action: PayloadAction<ErrorMessage>) => {
            state.content = action.payload;
            state.type = 'error';
        },
        setOrderInfo: (state, action: PayloadAction<OrderInfo>) => {
            state.content = action.payload;
            state.type = 'order-info';
        },
    },
    extraReducers: (builder) => {
        builder.addCase(setOrder.pending, (state, action) => {
            state.isOpen = true;
            state.loadingContent = true;
        });
        builder.addCase(
            setOrder.fulfilled,
            (state, action: PayloadAction<Order>) => {
                state.content = action.payload;
                state.type = 'order';
                state.loadingContent = false;
            }
        );
        builder.addCase(setOrder.rejected, (state, action) => {
            state.loadingContent = false;
            state.error = action.error;
        });
    },
});

export default modalSlice.reducer;

export const {
    setIngredient,
    openModal,
    closeModal,
    setAuthProblemMessage,
    setOrderInfo,
} = modalSlice.actions;
