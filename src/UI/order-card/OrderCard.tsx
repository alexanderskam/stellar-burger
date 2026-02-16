import { FC } from 'react';
import styles from './OrderCard.module.css';
import {
    CurrencyIcon,
    FormattedDate,
} from '@ya.praktikum/react-developer-burger-ui-components';
import { IIngredient } from '../../types/types';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../redux/store';
import { openModal, setOrderInfo } from '../../redux/slices/modalSlice';
import { nanoid } from 'nanoid';
import loader from '../../images/3-dots-scale-white-36.svg';
import Status from '../status/Status';

interface IProps {
    orderInfo: {
        status: 'done' | 'pending' | 'created';
        date: Date;
        name: string;
        number: number;
        identificators: string[];
        unsortedIngredients: IIngredient[];
    };
    inPersonal?: boolean;
}

const OrderCard: FC<IProps> = ({ orderInfo, inPersonal = false }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { date, name, number, identificators, unsortedIngredients, status } =
        orderInfo;
    const orderNumber = '#' + number;
    let findArray = [...identificators];
    const ingredients = unsortedIngredients.filter((ingredient) => {
        if (findArray.length !== 0 && findArray.includes(ingredient._id)) {
            findArray = findArray.filter((id) => id !== ingredient._id);
            return true;
        } else return false;
    });
    const handleModalCreation = (): void => {
        dispatch(
            setOrderInfo({
                date: date.toISOString(),
                number: orderNumber,
                status,
                ingredients,
                totalCost,
                name,
            })
        );
        dispatch(openModal());
    };
    const costs = ingredients.map((ingredient) => ingredient.price);
    const totalCost = costs.reduce((acc, cost) => {
        return (acc += cost);
    }, 0);
    const visibleIngredients = ingredients.slice(0, 5);
    const rest = ingredients.length - 5;
    return (
        <div className={styles.main} onClick={handleModalCreation}>
            <div className={styles.heading}>
                <p>{orderNumber}</p>
                <p style={{ color: 'gray' }}>
                    <FormattedDate date={date} />
                </p>
            </div>
            {name === '' ? (
                <img src={loader} alt="Загрузка..." />
            ) : (
                <h2 style={{ marginTop: 0 }}>{name}</h2>
            )}
            {inPersonal && <Status status={status} />}

            <div className={styles.bottom_container}>
                <div className={styles.ingredients_stack}>
                    {visibleIngredients.map((ingredient) => {
                        return (
                            <div key={nanoid()} className={styles.ingredient}>
                                <img
                                    src={ingredient.image}
                                    alt={ingredient.type}
                                />
                            </div>
                        );
                    })}
                    {rest > 0 ? (
                        <div className={`${styles.ingredient} ${styles.more}`}>
                            {`+${rest}`}
                        </div>
                    ) : (
                        <></>
                    )}
                </div>
                <div className={styles.cost}>
                    <p className="mr-2">{totalCost}</p>
                    <CurrencyIcon type="primary" />
                </div>
            </div>
        </div>
    );
};

export default OrderCard;
