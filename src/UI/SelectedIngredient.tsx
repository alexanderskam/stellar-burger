import { useDispatch } from 'react-redux';
import './SelectedIngredient.css';
import {
    DragIcon,
    CurrencyIcon,
    LockIcon,
    DeleteIcon,
} from '@ya.praktikum/react-developer-burger-ui-components';
import { AppDispatch } from '../redux/store';
import { decreaseCounter } from '../redux/slices/ingredientsSlice';
import { deleteIngredient, moveCards } from '../redux/slices/constructorSlice';
import { useDrag, useDrop } from 'react-dnd';
import React, { FC, useEffect, useRef, useState } from 'react';
import { IIngredientWithNID } from '../types/types';

interface IProps {
    bunType: 'up' | 'down' | 'other';
    ingredientDrag: boolean;
    ingredient: IIngredientWithNID;
}

interface DragItem {
    nid: string;
    type: string;
}

const SelectedIngredient: FC<IProps> = ({
    ingredient,
    bunType = 'other',
    ingredientDrag,
}) => {
    const dispatch = useDispatch<AppDispatch>();

    const ref = useRef<HTMLDivElement>(null);

    const [localIsDragging, setLocalIsDragging] = useState<boolean>(false);

    const [, drop] = useDrop<DragItem, void, unknown>({
        accept: 'card',
        hover: (item: DragItem, monitor) => {
            const dragId = item.nid;
            const hoverId = ingredient.nid;
            if (dragId === hoverId) return;

            dispatch(
                moveCards({
                    dragId,
                    hoverId,
                })
            );
        },
    });

    const [{ isDragging }, drag, preview] = useDrag<
        IIngredientWithNID,
        void,
        { isDragging: boolean }
    >({
        type: 'card',
        item: ingredient,
        collect: (monitor) => ({
            isDragging: monitor.isDragging(),
        }),
        end: () => {
            setLocalIsDragging(false);
        },
    });

    useEffect(() => {
        if (isDragging) {
            setLocalIsDragging(true);
        }
    }, [isDragging]);

    const opacity = isDragging || localIsDragging ? 0.5 : 1;
    preview(drag(drop(ref)));

    const handleDeleteIngredient = (): void => {
        dispatch(decreaseCounter(ingredient._id));
        dispatch(deleteIngredient(ingredient.nid));
    };

    return (
        <>
            {ingredient.type === 'bun' && bunType === 'up' && (
                <div className="with-icon">
                    <div style={{ visibility: 'hidden' }}>
                        <DragIcon type="primary" />
                    </div>
                    <div
                        className="bun-up"
                        style={
                            ingredientDrag
                                ? {
                                      border: '2px dashed blue',
                                  }
                                : {}
                        }
                    >
                        <img
                            className="select-ingredient-pic"
                            src={ingredient.image}
                            alt="Изображение"
                        />
                        <p className="ingredient-name">{ingredient.name}</p>
                        <div className="ingredient-price">
                            <CurrencyIcon type="primary" />
                            <div className="ml-2"></div>
                            <p>{ingredient.price}</p>
                        </div>
                        <LockIcon type="secondary" />
                    </div>
                </div>
            )}
            {ingredient.type === 'bun' && bunType === 'down' && (
                <div className="with-icon">
                    <div style={{ visibility: 'hidden' }}>
                        <DragIcon type="primary" />
                    </div>
                    <div
                        className="bun-down"
                        style={
                            ingredientDrag
                                ? {
                                      border: '2px dashed blue',
                                  }
                                : {}
                        }
                    >
                        <img
                            className="select-ingredient-pic"
                            src={ingredient.image}
                            alt="Изображение"
                        />
                        <p className="ingredient-name">{ingredient.name}</p>
                        <div className="ingredient-price">
                            <CurrencyIcon type="primary" />
                            <div className="ml-2"></div>
                            <p>{ingredient.price}</p>
                        </div>
                        <LockIcon type="secondary" />
                    </div>
                </div>
            )}
            {ingredient.type !== 'bun' && (
                <div ref={ref} className="with-icon" style={{ opacity }}>
                    {' '}
                    <div
                        style={{
                            cursor: 'pointer',
                        }}
                    >
                        <DragIcon type="primary" />
                    </div>
                    <div className="stuff">
                        <img
                            className="select-ingredient-pic"
                            src={ingredient.image}
                            alt="Изображение"
                        />
                        <p className="ingredient-name">{ingredient.name}</p>
                        <div className="ingredient-price">
                            <CurrencyIcon type="primary" />
                            <div className="ml-2"></div>
                            <p>{ingredient.price}</p>
                        </div>
                        <div
                            style={{
                                cursor: 'pointer',
                            }}
                        >
                            <DeleteIcon
                                type="primary"
                                onClick={handleDeleteIngredient}
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default SelectedIngredient;
