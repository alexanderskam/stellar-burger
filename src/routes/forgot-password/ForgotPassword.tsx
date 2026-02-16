import {
    Button,
    Input,
} from '@ya.praktikum/react-developer-burger-ui-components';
import styles from './ForgotPassword.module.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import loader from '../../images/3-dots-scale-white-36.svg';
import { forgotPassword } from '../../utils/axiosConfig/requests';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import Modal from '../../components/Modal';
import {
    openModal,
    setAuthProblemMessage,
} from '../../redux/slices/modalSlice';
import { setCanBeOpened } from '../../redux/slices/resetSlice';

const ForgotPassword = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const isOpen = useSelector((state: RootState) => state.modal.isOpen);
    const [email, setEmail] = useState<string>('');
    const [isLoading, setLoading] = useState<boolean>(false);
    const sendEmail = async (): Promise<void> => {
        setLoading(true);
        try {
            await forgotPassword(email);
            setEmail('');
            dispatch(setCanBeOpened(true));
            navigate('/reset-password');
        } catch {
            dispatch(
                setAuthProblemMessage({
                    message: 'Невалидный E-mail',
                })
            );
            dispatch(openModal());
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className={styles.main}>
            <h3>Восстановление пароля</h3>
            <div className="mt-2">
                <Input
                    placeholder="E-mail"
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                    }}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                />
            </div>
            <div className={styles.button}>
                <Button
                    htmlType="button"
                    type="primary"
                    size="large"
                    onClick={sendEmail}
                    disabled={email === '' || isLoading}
                >
                    {isLoading ? (
                        <img src={loader} alt="Загрузка..." />
                    ) : (
                        'Восстановить'
                    )}
                </Button>
            </div>
            <p>
                <span
                    style={{
                        color: 'gray',
                    }}
                >
                    Вспомнили пароль?
                </span>{' '}
                <span
                    onClick={() => {
                        navigate('/login');
                    }}
                    style={{
                        cursor: 'pointer',
                        color: 'rgb(43, 43, 202)',
                    }}
                >
                    Войти
                </span>
            </p>
            {isOpen && <Modal />}
        </div>
    );
};

export default ForgotPassword;
