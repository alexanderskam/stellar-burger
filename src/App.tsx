import { Route, Routes } from 'react-router-dom';
import Main from './routes/main-page/Main';
import Feed from './routes/feed/Feed';
import Orders from './routes/orders/Orders';
import Account from './routes/account/Account';
import OutletRoute from './outlet/OutletRoute';
import Login from './routes/login/Login';
import ProtectedRouteComponent from './protectComponent/ProtectedRouteComponent';
import Register from './routes/register/Register';
import ForgotPassword from './routes/forgot-password/ForgotPassword';
import ResetPassword from './routes/reset-password/ResetPassword';

function App() {
    return (
        <Routes>
            <Route path="/" element={<OutletRoute />}>
                <Route index={true} element={<Main />} />
                <Route
                    path="/profile"
                    element={<ProtectedRouteComponent element={<Account />} />}
                />
                <Route
                    path="/profile/orders"
                    element={<ProtectedRouteComponent element={<Orders />} />}
                />
                <Route path="/feed" element={<Feed />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
            </Route>
        </Routes>
    );
}

export default App;
