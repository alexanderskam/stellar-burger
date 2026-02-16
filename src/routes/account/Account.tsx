import { FC, useEffect, useState } from 'react';
import styles from './Account.module.css';
import {
    Button,
    Input,
} from '@ya.praktikum/react-developer-burger-ui-components';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { editUser, logout } from '../../utils/axiosConfig/requests';
import { logoutUser, setUser } from '../../redux/slices/userSlice';
import { useNavigate } from 'react-router-dom';
import loader from '../../images/3-dots-scale-white-36.svg';

interface IForm {
    email: string;
    name: string;
    password: string;
}

const Account: FC = () => {
    const navigate = useNavigate();
    const user = useSelector((state: RootState) => state.user);
    const dispatch = useDispatch<AppDispatch>();
    const [isLoading, setLoading] = useState<boolean>(false);
    const [form, setForm] = useState<IForm>({
        email: user.email,
        name: user.userName,
        password: '',
    });
    const initialForm: IForm = {
        email: user.email,
        name: user.userName,
        password: '',
    };
    const [isEdited, setEdited] = useState<boolean>(false);
    const submitForm = async (): Promise<void> => {
        try {
            console.log('Изменение данных...');
            await editUser(form.email, form.name, form.password);
            dispatch(setUser(form));
            setEdited(false);
            setForm({ ...form, password: '' });
            console.log('Успешно');
        } catch {
            console.log('Не удалось изменить данные');
        }
    };
    const handleLogout = async (): Promise<void> => {
        try {
            setLoading(true);
            console.log('Логаут...');
            await logout();
            dispatch(logoutUser());
            setEdited(false);
            console.log('Успешно');
            navigate('/login');
            setLoading(false);
        } catch {
            console.log('Не удалось выполнить логаут');
        }
    };
    const handleMoveToOrders = (): void => {
        navigate('/profile/orders');
    };
    useEffect(() => {
        const isFormEdited =
            initialForm.email !== form.email ||
            initialForm.name !== form.name ||
            initialForm.password !== form.password;

        setEdited(isFormEdited);
    }, [form]);

    return (
        <div className={styles.main}>
            <div className={styles.left_column}>
                {isLoading ? (
                    <div className={styles.loader}>
                        <img src={loader} alt="Загрузка..." />
                    </div>
                ) : (
                    <>
                        <h1 className={styles.h1_main}>Профиль</h1>
                        <h1
                            className={styles.h1_secondary}
                            onClick={handleMoveToOrders}
                        >
                            История заказов
                        </h1>
                        <h1
                            className={styles.h1_secondary}
                            onClick={handleLogout}
                        >
                            Выйти
                        </h1>
                    </>
                )}

                <h3 className={styles.h3_secondary}>
                    В этом разделе вы можете изменить свои персональные данные
                </h3>
            </div>
            <div className={styles.right_column}>
                <form>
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
                        icon={'EditIcon'}
                        onPointerEnterCapture={undefined}
                        onPointerLeaveCapture={undefined}
                    ></Input>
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
                            icon={'EditIcon'}
                            onPointerEnterCapture={undefined}
                            onPointerLeaveCapture={undefined}
                        ></Input>
                    </div>
                    <div className="mt-2">
                        <Input
                            name={'password'}
                            type={'text'}
                            placeholder={'Новый пароль'}
                            value={form.password}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    [e.target.name]: e.target.value,
                                })
                            }
                            icon={'EditIcon'}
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
                            disabled={!isEdited}
                        >
                            Изменить
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Account;
