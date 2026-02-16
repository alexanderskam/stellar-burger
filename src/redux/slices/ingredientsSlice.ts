import axios from 'axios';
import {
    createSlice,
    createAsyncThunk,
    SerializedError,
    PayloadAction,
} from '@reduxjs/toolkit';
import { IIngredient } from '../../types/types';
import { BASE_URL } from '../../utils/constants';

interface IIngredientSlice {
    ingredients: IIngredient[];
    isLoading: boolean;
    error: null | SerializedError;
}

const initialState: IIngredientSlice = {
    ingredients: [],
    isLoading: true,
    error: null,
};

export const fetchIngredients = createAsyncThunk(
    'ingredients/fetchIngredients',
    async (): Promise<IIngredient[]> => {
        try {
            const result = await axios.get(
                `https://${BASE_URL}/api/ingredients`
            );
            const requiredObject = result.data;
            const data = requiredObject.data;
            return data.map((ingredient: IIngredient) => {
                return { ...ingredient, inConstructor: 0 };
            });
        } catch (error) {
            if (error instanceof Error)
                console.log(
                    'Error fetching in ingredients slice',
                    error.message
                );
            throw error;
        }
    }
);

const ingredientsSlice = createSlice({
    name: 'ingredients',
    initialState,
    reducers: {
        increaseCounter: (state, action: PayloadAction<string>) => {
            state.ingredients = state.ingredients.map((ingredient) => {
                if (ingredient._id === action.payload) {
                    return {
                        ...ingredient,
                        inConstructor: ingredient.inConstructor + 1,
                    };
                }

                return ingredient;
            });
        },
        decreaseCounter: (state, action: PayloadAction<string>) => {
            state.ingredients = state.ingredients.map((ingredient) => {
                if (ingredient._id === action.payload) {
                    return {
                        ...ingredient,
                        inConstructor: ingredient.inConstructor - 1,
                    };
                }

                return ingredient;
            });
        },
    },
    extraReducers: (builder) => {
        builder.addCase(fetchIngredients.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(
            fetchIngredients.fulfilled,
            (state, action: PayloadAction<IIngredient[]>) => {
                state.isLoading = false;
                state.ingredients = action.payload;
            }
        );
        builder.addCase(fetchIngredients.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error;
        });
    },
});

export const { increaseCounter, decreaseCounter } = ingredientsSlice.actions;
export default ingredientsSlice.reducer;
