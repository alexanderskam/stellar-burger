import {
    Button,
    Input,
} from '@ya.praktikum/react-developer-burger-ui-components';
import styles from './Register.module.css';
import loader from '../../images/3-dots-scale-white-36.svg';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registration } from '../../utils/axiosConfig/requests';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from '../../redux/slices/userSlice';
import {
    openModal,
    setAuthProblemMessage,
} from '../../redux/slices/modalSlice';
import { AppDispatch, RootState } from '../../redux/store';
import Modal from '../../components/Modal';

enum ErrorCodes {
    SERVER_ERROR_500 = 'Request failed with status code 500',
    FORBIDDEN_403 = 'Request failed with status code 403',
    NOT_FOUND_404 = 'Request failed with status code 404',
    BAD_REQUEST_400 = 'Request failed with status code 400',
}

interface IForm {
    name: string;
    email: string;
    password: string;
}

const Register = () => {
    const isOpen = useSelector((state: RootState) => state.modal.isOpen);
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const [isLoading, setLoading] = useState<boolean>(false);
    const [showed, show] = useState<boolean>(false);
    const [form, setForm] = useState<IForm>({
        name: '',
        email: '',
        password: '',
    });
    const [eError, setEError] = useState<boolean>(false);
    const handleShowPassword = (): void => {
        show(!showed);
    };
    const submitForm = async (): Promise<void> => {
        setLoading(true);
        try {
            const response: IForm = await registration(
                form.email,
                form.password,
                form.name
            );
            setForm({
                name: '',
                email: '',
                password: '',
            });
            dispatch(setUser({ ...response, password: '' }));
            navigate('/');

            show(false);
            if (eError) setEError(false);
        } catch (error) {
            if (error instanceof Error) {
                console.log('Ошибка поймана', error.message);

                if (error.message === ErrorCodes.SERVER_ERROR_500) {
                    setEError(true);
                } else if (error.message === ErrorCodes.FORBIDDEN_403) {
                    setEError(false);
                    dispatch(
                        setAuthProblemMessage({
                            message: 'Невалидные данные (имя, почта, пароль).',
                        })
                    );
                    dispatch(openModal());
                } else {
                    setEError(false);
                    dispatch(
                        setAuthProblemMessage({
                            message: `Ошибка регистрации: ${error.message}. Попробуйте снова`,
                        })
                    );
                    dispatch(openModal());
                }
            } else {
                // Обработка неизвестной ошибки
                console.log('Неизвестная ошибка', error);
                setEError(false);
                dispatch(
                    setAuthProblemMessage({
                        message:
                            'Произошла неизвестная ошибка. Попробуйте снова',
                    })
                );
                dispatch(openModal());
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.main}>
            <h3>Регистрация</h3>
            <div className="mt-2">
                <Input
                    name={'name'}
                    type={'text'}
                    placeholder={'Имя пользователя'}
                    value={form.name}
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
            <div className={'mt-10'}>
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
                    error={eError}
                    errorText='Адрес должен включать символ "@"'
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                ></Input>
            </div>
            <div className={eError ? '' : 'mt-10'}>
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
                <div className={styles.button}>
                    <Button
                        htmlType="button"
                        type="primary"
                        size="large"
                        onClick={submitForm}
                        disabled={
                            !form.email ||
                            !form.password ||
                            !form.name ||
                            isLoading
                        }
                    >
                        {isLoading ? (
                            <div className={styles.loader}>
                                <img src={loader} alt="Загрузка..." />
                            </div>
                        ) : (
                            'Зарегистрироваться'
                        )}
                    </Button>
                </div>
                <p className="mt-15">
                    <span
                        style={{
                            color: 'gray',
                        }}
                    >
                        Уже есть аккаунт?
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
            </div>
            {isOpen && <Modal />}
        </div>
    );
};

export default Register;
