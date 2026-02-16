import { Outlet } from 'react-router-dom';
import '../App.css';
import AppHeader from '../components/AppHeader';

const OutletRoute = () => {
    return (
        <div className="App">
            <AppHeader />
            <Outlet />
        </div>
    );
};

export default OutletRoute;
