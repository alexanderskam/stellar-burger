import {
    Logo,
    Tab,
    BurgerIcon,
    ListIcon,
    ProfileIcon,
} from '@ya.praktikum/react-developer-burger-ui-components';
import './AppHeader.css';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';

const AppHeader = () => {
    const userName = useSelector((state: RootState) => state.user.userName);
    return (
        <header className="main">
            <div className="column-left">
                <NavLink
                    to="/"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                >
                    {({ isActive }) => (
                        <Tab value="one" active={isActive} onClick={() => {}}>
                            <div className="center-word">
                                <BurgerIcon
                                    type={isActive ? 'primary' : 'secondary'}
                                />
                                <span className="ml-2">Конструктор</span>
                            </div>
                        </Tab>
                    )}
                </NavLink>
                <NavLink
                    to="/feed"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                >
                    {({ isActive }) => (
                        <Tab value="two" active={isActive} onClick={() => {}}>
                            <div className="center-word">
                                <ListIcon
                                    type={isActive ? 'primary' : 'secondary'}
                                />
                                <span className="ml-2">Лента заказов</span>
                            </div>
                        </Tab>
                    )}
                </NavLink>
            </div>

            <Logo className="Logo" />

            <div className="column-right">
                <NavLink
                    to="/profile"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                >
                    {({ isActive }) => (
                        <Tab value="three" active={isActive} onClick={() => {}}>
                            <div className="center-word">
                                <ProfileIcon
                                    type={isActive ? 'primary' : 'secondary'}
                                />
                                <span className="ml-2">
                                    {userName === ''
                                        ? 'Личный кабинет'
                                        : userName}
                                </span>
                            </div>
                        </Tab>
                    )}
                </NavLink>
            </div>
        </header>
    );
};

export default AppHeader;
