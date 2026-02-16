import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IIngredientWithNID } from '../../types/types';

interface IConstructorSlice {
    components: IIngredientWithNID[];
    includesBun: boolean;
}

interface IDnD {
    dragId: string;
    hoverId: string;
}

const initialState: IConstructorSlice = {
    components: [],
    includesBun: false,
};

const constructorSlice = createSlice({
    name: 'bConstructor',
    initialState,
    reducers: {
        addIngredient: (state, action: PayloadAction<IIngredientWithNID>) => {
            if (action.payload.type === 'bun' && state.includesBun === true) {
                const withoutBuns = state.components.filter(
                    (component) => component.type !== 'bun'
                );
                withoutBuns.push(action.payload);
                state.components = withoutBuns;
            } else if (
                action.payload.type === 'bun' &&
                state.includesBun === false
            ) {
                state.components.push(action.payload);
                state.includesBun = true;
            } else state.components.push(action.payload);
        },
        deleteIngredient: (state, action: PayloadAction<string>) => {
            state.components = state.components.filter((ingredient) => {
                return ingredient.nid !== action.payload;
            });
        },
        moveCards: (state, action: PayloadAction<IDnD>) => {
            const { dragId, hoverId } = action.payload;

            const dragIndex = state.components.findIndex(
                (c) => c.nid === dragId
            );
            const hoverIndex = state.components.findIndex(
                (c) => c.nid === hoverId
            );

            if (dragIndex !== -1 && hoverIndex !== -1) {
                [state.components[hoverIndex], state.components[dragIndex]] = [
                    state.components[dragIndex],
                    state.components[hoverIndex],
                ];
            }
        },
    },
});

export default constructorSlice.reducer;

export const { addIngredient, deleteIngredient, moveCards } =
    constructorSlice.actions;
