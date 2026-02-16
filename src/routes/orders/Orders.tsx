import { FC, useEffect, useState } from 'react';
import styles from './Orders.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { logout } from '../../utils/axiosConfig/requests';
import { logoutUser } from '../../redux/slices/userSlice';
import { useNavigate } from 'react-router-dom';
import loader from '../../images/3-dots-scale-white-36.svg';
import Scrollbars from 'react-custom-scrollbars';
import OrderCard from '../../UI/order-card/OrderCard';
import Modal from '../../components/Modal';
import { fetchIngredients } from '../../redux/slices/ingredientsSlice';
import {
    wsConnectToken,
    wsDisconnectToken,
} from '../../redux/slices/feed/extraActions';
import { BASE_URL } from '../../utils/constants';
import { WebsocketStatus } from '../../types/websocketTypes';

const maxHeight = window.innerHeight * 0.895;

const Account: FC = () => {
    const isOpen = useSelector((state: RootState) => state.modal.isOpen);
    const unsortedIngredients = useSelector(
        (state: RootState) => state.ingredients.ingredients
    );
    const feed = useSelector((state: RootState) => state.personal_feed.feed);
    const connectingStatus = useSelector(
        (state: RootState) => state.personal_feed.status
    );
    const { orders } = feed;
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const [isLoading, setLoading] = useState<boolean>(false);
    if (unsortedIngredients.length === 0) {
        dispatch(fetchIngredients());
    }
    const handleLogout = async (): Promise<void> => {
        try {
            setLoading(true);
            console.log('Логаут...');
            await logout();
            dispatch(logoutUser());
            console.log('Успешно');
            navigate('/login');
            setLoading(false);
        } catch {
            console.log('Не удалось выполнить логаут');
        }
    };
    const handleMoveToProfile = (): void => {
        navigate('/profile');
    };
    useEffect(() => {
        console.log('USEEFFECT connecting...');
        dispatch(wsConnectToken(`wss://${BASE_URL}/orders`));
        return () => {
            console.log('USEEFFECT disconnecting...');
            dispatch(wsDisconnectToken());
        };
    }, []);

    return (
        <div className={styles.main}>
            <div className={styles.left_column}>
                {isLoading ? (
                    <div className={styles.loader}>
                        <img src={loader} alt="Загрузка..." />
                    </div>
                ) : (
                    <>
                        <h1
                            className={`${styles.h1_secondary} ${styles.first}`}
                            onClick={handleMoveToProfile}
                        >
                            Профиль
                        </h1>
                        <h1 className={styles.h1_main}>История заказов</h1>
                        <h1
                            className={`${styles.h1_secondary} ${styles.last}`}
                            onClick={handleLogout}
                        >
                            Выйти
                        </h1>
                    </>
                )}
                <h3 className={styles.h3_secondary}>
                    В этом разделе вы можете посмотреть свою историю заказов
                </h3>
            </div>
            <div className={styles.right_column}>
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
                                    _id,
                                    status,
                                    number,
                                    createdAt,
                                    name,
                                } = order;
                                const date = new Date(createdAt);
                                return (
                                    <OrderCard
                                        key={_id}
                                        orderInfo={{
                                            identificators: ingredients,
                                            date,
                                            number,
                                            unsortedIngredients,
                                            status,
                                            name,
                                        }}
                                        inPersonal={true}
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
            {isOpen && <Modal />}
        </div>
    );
};

export default Account;
