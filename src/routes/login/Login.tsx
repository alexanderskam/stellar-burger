import {
    Button,
    Input,
} from '@ya.praktikum/react-developer-burger-ui-components';
import styles from './Login.module.css';
import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../utils/axiosConfig/requests';
import { setUser } from '../../redux/slices/userSlice';
import loader from '../../images/3-dots-scale-white-36.svg';
import {
    openModal,
    setAuthProblemMessage,
} from '../../redux/slices/modalSlice';
import { AppDispatch, RootState } from '../../redux/store';
import Modal from '../../components/Modal';

interface IForm {
    email: string;
    password: string;
}

interface IUser {
    email: string;
    name: string;
}

const Login: FC = () => {
    const isOpen = useSelector((state: RootState) => state.modal.isOpen);
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const [isLoading, setLoading] = useState<boolean>(false);
    const [form, setForm] = useState<IForm>({
        email: '',
        password: '',
    });
    const [showed, show] = useState<boolean>(false);
    const handleShowPassword = (): void => {
        show(!showed);
    };
    const submitForm = async (): Promise<void> => {
        setLoading(true);
        try {
            const response: IUser = await login(form.email, form.password);
            setForm({
                email: '',
                password: '',
            });
            dispatch(setUser({ ...response, password: '' }));
            navigate('/');
            show(false);
        } catch {
            dispatch(
                setAuthProblemMessage({
                    message: 'Неверный логин или пароль',
                })
            );
            dispatch(openModal());
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.main}>
            <h3>Вход</h3>
            <div className="mt-2">
                <Input
                    name={'email'}
                    type={'email'}
                    placeholder={'E-mail'}
                    value={form.email}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            [e.target.name]: e.target.value,
                        })
                    }
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                ></Input>
            </div>
            <div className="mt-7">
                <Input
                    name={'password'}
                    type={showed ? 'text' : 'password'}
                    placeholder={'Пароль'}
                    value={form.password}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            [e.target.name]: e.target.value,
                        })
                    }
                    icon={'ShowIcon'}
                    onIconClick={handleShowPassword}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                ></Input>
            </div>
            <div className={styles.button}>
                <Button
                    htmlType="button"
                    type="primary"
                    size="large"
                    onClick={submitForm}
                    disabled={!form.email || !form.password || isLoading}
                >
                    {isLoading ? (
                        <div className={styles.loader}>
                            <img src={loader} alt="Загрузка..." />
                        </div>
                    ) : (
                        'Войти'
                    )}
                </Button>
            </div>
            <p className="mt-15">
                <span
                    style={{
                        color: 'gray',
                    }}
                >
                    Вы - новый пользователь?
                </span>{' '}
                <span
                    onClick={() => {
                        navigate('/register');
                    }}
                    style={{
                        cursor: 'pointer',
                        color: 'rgb(43, 43, 202)',
                    }}
                >
                    Зарегистрироваться
                </span>
            </p>
            <p>
                <span
                    style={{
                        color: 'gray',
                    }}
                >
                    Забыли пароль?
                </span>{' '}
                <span
                    onClick={() => {
                        navigate('/forgot-password');
                    }}
                    style={{
                        cursor: 'pointer',
                        color: 'rgb(43, 43, 202)',
                    }}
                >
                    Восстановить пароль
                </span>
            </p>
            {isOpen && <Modal />}
        </div>
    );
};

export default Login;
