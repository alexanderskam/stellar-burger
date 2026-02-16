import { Navigate } from 'react-router-dom';
import { getUser } from '../utils/axiosConfig/requests';
import { FC, ReactElement, ReactNode, useEffect, useState } from 'react';
import styles from './ProtectedProfileComponent.module.css';
import loader from '../images/3-dots-scale-white-36.svg';
import { useDispatch } from 'react-redux';
import { setUser } from '../redux/slices/userSlice';
import { AppDispatch } from '../redux/store';

interface UserResponseSuccess {
    success: true;
    user: {
        name: string;
        email: string;
    };
}

interface UserResponseFail {
    success: false;
}

interface IProps {
    element: ReactElement;
}

const ProtectedRouteComponent: FC<IProps> = ({ element }) => {
    const dispatch = useDispatch<AppDispatch>();
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(
        null
    );

    useEffect(() => {
        const checkUser = async (): Promise<void> => {
            setIsLoading(true);
            const response: UserResponseSuccess | UserResponseFail =
                await getUser();
            if (response.success) {
                setIsAuthenticated(true);
                dispatch(setUser({ ...response.user, password: '' }));
            } else {
                setIsAuthenticated(false);
            }
            setIsLoading(false);
        };

        checkUser();
    }, []);

    if (isLoading) {
        return (
            <div className={styles.loader}>
                <img src={loader} alt="Загрузка..." />
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to={'/login'} replace />;
    }

    return element;
};

export default ProtectedRouteComponent;
