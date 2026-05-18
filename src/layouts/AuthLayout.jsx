import 'react';
import { Outlet } from 'react-router';
const AuthLayout = () => {
    return (
        <div>
            <div className='container mx-auto items-center'>
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default AuthLayout;