import {
    Button,
    Input,
} from '@ya.praktikum/react-developer-burger-ui-components';
import styles from '../forgot-password/ForgotPassword.module.css';
import { FC, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import loader from '../../images/3-dots-scale-white-36.svg';
import { resetPassword } from '../../utils/axiosConfig/requests';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import Modal from '../../components/Modal';
import {
    openModal,
    setAuthProblemMessage,
} from '../../redux/slices/modalSlice';
import { setCanBeOpened } from '../../redux/slices/resetSlice';

interface IForm {
    password: string;
    code: string;
}

const ResetPassword: FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const isOpen = useSelector((state: RootState) => state.modal.isOpen);
    const canBeOpened = useSelector(
        (state: RootState) => state.reset.canBeOpened
    );
    const [form, setForm] = useState<IForm>({
        password: '',
        code: '',
    });
    const [isLoading, setLoading] = useState(false);
    const [showed, show] = useState(false);
    const handleShowPassword = () => {
        show(!showed);
    };
    const sendEmail = async (): Promise<void> => {
        setLoading(true);
        try {
            await resetPassword(form);
            setForm({
                password: '',
                code: '',
            });
            dispatch(setCanBeOpened(false));
            navigate('/login');
        } catch {
            dispatch(
                setAuthProblemMessage({
                    message: 'Неверный код',
                })
            );
            dispatch(openModal());
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        if (!canBeOpened) {
            navigate('/forgot-password');
        }
    }, []);

    return (
        <div className={styles.main}>
            <h3>Восстановление пароля</h3>
            <div className="mt-2">
                <Input
                    name={'password'}
                    type={showed ? 'text' : 'password'}
                    placeholder={'Новый пароль'}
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
            <div className="mt-7">
                <Input
                    placeholder="Код из письма"
                    type="text"
                    name="code"
                    value={form.code}
                    onChange={(e) => {
                        setForm({
                            ...form,
                            [e.target.name]: e.target.value,
                        });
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
                    disabled={
                        form.code === '' || form.password === '' || isLoading
                    }
                >
                    {isLoading ? (
                        <img src={loader} alt="Загрузка..." />
                    ) : (
                        'Сохранить'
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

export default ResetPassword;
