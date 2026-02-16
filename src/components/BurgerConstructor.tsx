import './BurgerConstructor.css';
import SelectedIngredient from '../UI/SelectedIngredient';
import { Scrollbars } from 'react-custom-scrollbars';
import {
    Button,
    CurrencyIcon,
} from '@ya.praktikum/react-developer-burger-ui-components';
import NoIngredient from '../UI/NoIngredient';
import { useDispatch, useSelector } from 'react-redux';
import { useDrop } from 'react-dnd';
import { AppDispatch, RootState } from '../redux/store';
import { openModal, setOrder } from '../redux/slices/modalSlice';
import {
    decreaseCounter,
    increaseCounter,
} from '../redux/slices/ingredientsSlice';
import { addIngredient } from '../redux/slices/constructorSlice';
import { nanoid } from 'nanoid';
import { getUser } from '../utils/axiosConfig/requests';
import { setUser } from '../redux/slices/userSlice';
import { useNavigate } from 'react-router-dom';
import { FC, useRef } from 'react';
import { IIngredient, IIngredientWithNID } from '../types/types';

const maxHeight = window.innerHeight * 0.45;

interface IUserResponseSuccess {
    success: true;
    user: {
        name: string;
        email: string;
    };
}

interface IUserResponseFail {
    success: false;
}

interface DropResult {
    isOver: boolean;
}

const BurgerConstructor: FC = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const components = useSelector(
        (state: RootState) => state.bConstructor.components
    );
    const includesBun = useSelector(
        (state: RootState) => state.bConstructor.includesBun
    );

    const elementRef = useRef<HTMLDivElement>(null);

    const [{ isOver }, dropRef] = useDrop<IIngredient, void, DropResult>({
        accept: 'ingredient',
        drop: (ingredient: IIngredient) => {
            if (includesBun && ingredient.type === 'bun') {
                const currentBun = components.find(
                    (component: IIngredientWithNID) => component.type === 'bun'
                );
                if (currentBun) {
                    dispatch(decreaseCounter(currentBun._id));
                }
            }
            dispatch(increaseCounter(ingredient._id));
            dispatch(
                addIngredient({
                    ...ingredient,
                    nid: nanoid(),
                })
            );
        },
        collect: (monitor) => ({
            isOver: monitor.isOver(),
        }),
    });

    dropRef(elementRef);

    const bun =
        components.find((component) => component.type === 'bun') || null;
    const ingredients =
        components.filter((component) => component.type !== 'bun') || [];

    const ingredientsSum = (): number => {
        if (ingredients.length !== 0) {
            return ingredients.reduce((total, item) => total + item.price, 0);
        } else return 0;
    };
    const sumBuns = (): number => {
        if (bun) return bun.price * 2;
        else return 0;
    };

    const handleOrderCreation = async (): Promise<void> => {
        const response: IUserResponseSuccess | IUserResponseFail =
            await getUser();
        if (response.success) {
            dispatch(setUser({ ...response.user, password: '' }));
            dispatch(openModal());
            dispatch(setOrder(components));
        } else {
            navigate('/login');
        }
    };

    return (
        <div ref={elementRef} className={'constructor-main'}>
            {bun !== null ? (
                <SelectedIngredient
                    ingredient={bun}
                    bunType="up"
                    ingredientDrag={isOver}
                />
            ) : (
                <NoIngredient bunType="bun-up" ingredientDrag={isOver} />
            )}
            <Scrollbars
                autoHeight
                autoHeightMin={0} // минимальная высота скролла
                autoHeightMax={maxHeight}
                style={{
                    width: '100%',
                }}
            >
                <div className="constructor-scroll">
                    {ingredients.length !== 0 ? (
                        ingredients.map((ingredient) => (
                            <SelectedIngredient
                                bunType="other"
                                key={ingredient.nid}
                                ingredient={ingredient}
                                ingredientDrag={isOver}
                            />
                        ))
                    ) : (
                        <NoIngredient bunType="stuff" ingredientDrag={isOver} />
                    )}
                </div>
            </Scrollbars>
            {bun !== null ? (
                <SelectedIngredient
                    ingredient={bun}
                    bunType="down"
                    ingredientDrag={isOver}
                />
            ) : (
                <NoIngredient bunType="bun-down" ingredientDrag={isOver} />
            )}
            <div className="order-form">
                <div className="order-form-price">
                    <CurrencyIcon type="primary" />
                    <div className="ml-2"></div>
                    <h2>{sumBuns() + ingredientsSum()}</h2>
                </div>
                <Button
                    htmlType="button"
                    type="primary"
                    size="large"
                    onClick={handleOrderCreation}
                    disabled={bun === null || ingredients.length === 0}
                >
                    Оплатить
                </Button>
            </div>
        </div>
    );
};

export default BurgerConstructor;
