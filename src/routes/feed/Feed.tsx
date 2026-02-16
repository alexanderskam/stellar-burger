import Scrollbars from 'react-custom-scrollbars';
import OrderCard from '../../UI/order-card/OrderCard';
import styles from './Feed.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { fetchIngredients } from '../../redux/slices/ingredientsSlice';
import { FC, useEffect } from 'react';
import Modal from '../../components/Modal';
import { wsConnect, wsDisconnect } from '../../redux/slices/feed/extraActions';
import { BASE_URL } from '../../utils/constants';
import { nanoid } from 'nanoid';
import { WebsocketStatus } from '../../types/websocketTypes';
import loader from '../../images/3-dots-scale-white-36.svg';

const maxHeight = window.innerHeight * 0.88;

function chunkArray(array: number[], chunkSize: number) {
    const result = [];
    const isBigger = array.length >= 10 ? array.length - chunkSize * 2 + 1 : 0;
    for (let i = 0; i < chunkSize * 2; i += chunkSize) {
        result.push(array.slice(i, i + chunkSize));
    }
    return { result, isBigger };
}

const Feed: FC = () => {
    const isOpen = useSelector((state: RootState) => state.modal.isOpen);
    const connectingStatus = useSelector(
        (state: RootState) => state.feed.status
    );
    const feed = useSelector((state: RootState) => state.feed.feed);
    const { orders, total, totalToday } = feed;
    let done: number[] = [];
    let inProcess: number[] = [];
    if (orders) {
        done = orders
            .filter((order) => order.status === 'done')
            .map((order) => order.number);

        inProcess = orders
            .filter(
                (order) =>
                    order.status === 'pending' || order.status === 'created'
            )
            .map((order) => order.number);
    }

    const unsortedIngredients = useSelector(
        (state: RootState) => state.ingredients.ingredients
    );
    const dispatch = useDispatch<AppDispatch>();
    let counter = 0;
    if (unsortedIngredients.length === 0) {
        dispatch(fetchIngredients());
    }
    useEffect(() => {
        console.log('USEEFFECT connecting...');
        dispatch(wsConnect(`wss://${BASE_URL}/orders/all`));
        return () => {
            console.log('USEEFFECT disconnecting...');
            dispatch(wsDisconnect());
        };
    }, []);
    return (
        <div className={styles.main}>
            <div className={styles.left_column}>
                {connectingStatus === WebsocketStatus.ONLINE && orders ? (
                    <Scrollbars
                        autoHeight
                        autoHeightMin={0}
                        autoHeightMax={maxHeight}
                        style={{
                            width: '90%',
                        }}
                    >
                        <div className={styles.scroll}>
                            {orders.map((order) => {
                                const {
                                    ingredients,
                                    status,
                                    number,
                                    createdAt,
                                    name,
                                } = order;
                                const date = new Date(createdAt);

                                return (
                                    <OrderCard
                                        key={nanoid()}
                                        orderInfo={{
                                            identificators: ingredients,
                                            date,
                                            number,
                                            unsortedIngredients,
                                            status,
                                            name,
                                        }}
                                    />
                                );
                            })}
                        </div>
                    </Scrollbars>
                ) : (
                    <div className={styles.loader}>
                        <img src={loader} alt="Загрузка..." />
                    </div>
                )}
            </div>
            <div className={styles.right_column}>
                <div className={styles.status_container}>
                    <div className={styles.status}>
                        <h2>Готовы:</h2>
                        <div className={`${styles.orders_col} ${styles.done}`}>
                            {chunkArray(done, 5).result.map((col) => {
                                return (
                                    <div
                                        key={nanoid()}
                                        className={styles.orders}
                                    >
                                        {col.map((orderNumber) => {
                                            counter += 1;
                                            return counter !== 10 ? (
                                                <p
                                                    key={nanoid()}
                                                    className="mt-3 mb-3"
                                                >
                                                    {orderNumber}
                                                </p>
                                            ) : (
                                                <p
                                                    key={nanoid()}
                                                    className={`mt-3 mb-3 ${styles.rest}`}
                                                >
                                                    +
                                                    {
                                                        chunkArray(done, 5)
                                                            .isBigger
                                                    }
                                                </p>
                                            );
                                        })}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    <div className={styles.status}>
                        <h2>В работе:</h2>
                        <div className={styles.orders_col}>
                            {chunkArray(inProcess, 5).result.map((col) => {
                                return (
                                    <div
                                        key={nanoid()}
                                        className={styles.orders}
                                    >
                                        {col.map((orderNumber) => {
                                            counter += 1;
                                            return counter !== 10 ? (
                                                <p
                                                    key={nanoid()}
                                                    className="mt-3 mb-3"
                                                >
                                                    {orderNumber}
                                                </p>
                                            ) : (
                                                <p
                                                    key={nanoid()}
                                                    className={`mt-3 mb-3 ${styles.rest}`}
                                                >
                                                    +
                                                    {
                                                        chunkArray(done, 5)
                                                            .isBigger
                                                    }
                                                </p>
                                            );
                                        })}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
                <div className={styles.completed}>
                    <h2>Выполнено за все время:</h2>
                    <h1 className={styles.count}>{total}</h1>
                    <h2>Выполнено за сегодня:</h2>
                    <h1 className={styles.count}>{totalToday}</h1>
                </div>
            </div>
            {isOpen && <Modal />}
        </div>
    );
};

export default Feed;
