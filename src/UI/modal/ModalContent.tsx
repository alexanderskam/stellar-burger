import styles from './ModalContent.module.css';
import img from '../../images/done.svg';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { ErrorMessage, IIngredient, Order, OrderInfo } from '../../types/types';
import { FC } from 'react';
import {
    CurrencyIcon,
    FormattedDate,
} from '@ya.praktikum/react-developer-burger-ui-components';
import { nanoid } from 'nanoid';
import Scrollbars from 'react-custom-scrollbars';

const getStatusText = (status: string): string => {
    switch (status) {
        case 'done':
            return 'Выполнен';
        case 'pending':
            return 'В обработке';
        case 'created':
            return 'Создан';
        default:
            return 'Неизвестный статус';
    }
};

const maxHeight = window.innerHeight * 0.4;

const ModalContent: FC = () => {
    const {
        type,
        content: object,
        loadingContent,
    } = useSelector((state: RootState) => state.modal);

    console.log(object);
    return (
        <>
            {type === 'ingredient' && (
                <>
                    <img
                        className={styles.image}
                        src={(object as IIngredient).image}
                        alt="Изображение ингредиента"
                    />
                    <h2 className={styles.title}>
                        {(object as IIngredient).name}
                    </h2>
                    <div className={styles.cbju}>
                        <div className={styles.option}>
                            <h4>Белки, г</h4>
                            <p>{(object as IIngredient).proteins}</p>
                        </div>
                        <div className={styles.option}>
                            <h4>Жиры, г</h4>
                            <p>{(object as IIngredient).fat}</p>
                        </div>
                        <div className={styles.option}>
                            <h4>Углеводы, г</h4>
                            <p>{(object as IIngredient).carbohydrates}</p>
                        </div>
                        <div className={styles.option}>
                            <h4>Калории, ккал</h4>
                            <p>{(object as IIngredient).calories}</p>
                        </div>
                    </div>
                </>
            )}
            {type === 'order' && !loadingContent && (
                <>
                    <h1 className={styles.order_id}>
                        {(object as Order).order.number}
                    </h1>
                    <h3
                        style={{
                            marginTop: 0,
                        }}
                    >
                        Идентификатор заказа
                    </h3>
                    <img className={styles.done} src={img} alt="Готово" />
                    <p
                        style={{
                            marginBottom: 0,
                        }}
                    >
                        Ваш заказ начали готовить
                    </p>
                    <p
                        className={styles.secondary}
                        style={{
                            marginTop: 8,
                        }}
                    >
                        Дождитесь готовности на орбитальной станции
                    </p>
                </>
            )}
            {type === 'error' && (
                <>
                    <p>{(object as ErrorMessage).message}</p>
                </>
            )}
            {type === 'order-info' && (
                <div className={styles.main}>
                    <h3 className={styles.name}>
                        {(object as OrderInfo).name}
                    </h3>
                    <p className={styles.status}>
                        {getStatusText((object as OrderInfo).status)}
                    </p>
                    <h3>Состав:</h3>
                    <Scrollbars
                        autoHeight
                        autoHeightMin={0}
                        autoHeightMax={maxHeight}
                        style={{
                            width: '100%',
                        }}
                    >
                        {(object as OrderInfo).ingredients.map((ingredient) => {
                            return (
                                <div
                                    key={nanoid()}
                                    className={styles.ingredient_info}
                                >
                                    <div
                                        className={styles.ingredient_info_image}
                                    >
                                        <img
                                            src={ingredient.image}
                                            alt="Ингредиент"
                                        ></img>
                                    </div>
                                    <div
                                        className={styles.ingredient_info_text}
                                    >
                                        <p>{ingredient.name}</p>
                                        <div
                                            className={
                                                styles.ingredient_info_cost
                                            }
                                        >
                                            <p className="mr-2">
                                                {ingredient.price}
                                            </p>
                                            <CurrencyIcon type="primary" />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </Scrollbars>
                    <div className={styles.bottom}>
                        <div
                            style={{
                                color: 'gray',
                            }}
                        >
                            <FormattedDate
                                date={new Date((object as OrderInfo).date)}
                            />
                        </div>

                        <div className={styles.ingredient_info_cost}>
                            <p className="mr-2">
                                {(object as OrderInfo).totalCost}
                            </p>
                            <CurrencyIcon type="primary" />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ModalContent;
