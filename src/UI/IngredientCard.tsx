import { useDispatch, useSelector } from 'react-redux';
import { nanoid } from 'nanoid';
import { useDrag } from 'react-dnd';
import { AppDispatch, RootState } from '../redux/store';
import {
    decreaseCounter,
    increaseCounter,
} from '../redux/slices/ingredientsSlice';
import './IngredientCard.css';
import {
    ArrowUpIcon,
    CurrencyIcon,
    Counter,
} from '@ya.praktikum/react-developer-burger-ui-components';
import { addIngredient } from '../redux/slices/constructorSlice';
import { openModal, setIngredient } from '../redux/slices/modalSlice';
import { FC, MouseEventHandler } from 'react';
import { IIngredient, IIngredientWithNID } from '../types/types';

interface IProps {
    ingredient: IIngredient;
}

const IngredienCard: FC<IProps> = ({ ingredient }) => {
    const dispatch = useDispatch<AppDispatch>();
    const includesBun = useSelector(
        (state: RootState) => state.bConstructor.includesBun
    );
    const components = useSelector(
        (state: RootState) => state.bConstructor.components
    );
    const [, dragRef] = useDrag({
        type: 'ingredient',
        item: ingredient,
    });

    const { name, price, image, _id, inConstructor } = ingredient;

    const handleAdd: MouseEventHandler<HTMLParagraphElement> = (e) => {
        e.stopPropagation();
        if (includesBun === true && ingredient.type === 'bun') {
            const currentBun = components.find(
                (component: IIngredientWithNID) => component.type === 'bun'
            ) as IIngredientWithNID | undefined;

            if (currentBun) {
                dispatch(decreaseCounter(currentBun._id));
            }
        }
        dispatch(increaseCounter(_id));
        dispatch(addIngredient({ ...ingredient, nid: nanoid() }));
    };
    return (
        <div ref={dragRef as any} className="card">
            {inConstructor !== 0 && (
                <Counter
                    count={inConstructor}
                    size="default"
                    extraClass="badge"
                />
            )}
            <div
                className="info"
                onClick={() => {
                    dispatch(setIngredient(ingredient));
                    dispatch(openModal());
                }}
            >
                <img
                    className="ingredient-pic"
                    src={image}
                    alt="Изображение ингредиента"
                />
                <h4 className="with-icon">
                    {price}
                    <div className="ml-2"></div>
                    <CurrencyIcon type="primary" />
                </h4>
                <h3 className="title">{name}</h3>
                <p className="with-icon price" onClick={handleAdd}>
                    <ArrowUpIcon type="primary" />
                    Добавить
                </p>
            </div>
        </div>
    );
};

export default IngredienCard;
