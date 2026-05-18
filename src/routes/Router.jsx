import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import home from "../pages/home/home";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/authPages/Login";
import Register from "../pages/authPages/Register";
import PrivateRoute from "../provider/PrivateRoute";
import Profile from "../pages/Profile";
import ErrorPage from "../pages/Errorpage";
import About from "../pages/home/about";
import ForgetPass from "../pages/authPages/ForgetPass";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                path: '/',
                Component: home
            },
            {
                path:'/about',
                Component:About
            },
            {
                path: '/profile',
                element: <PrivateRoute>
                    <Profile></Profile>
                </PrivateRoute>
            },
        ]
    },
    {
        path: '/auth',
        Component: AuthLayout,
        children: [
            {
                path: 'login',
                Component: Login
            },
            {
                path: 'register',
                Component: Register
            },
            {
                path:'/auth/forget-pass',
                Component:ForgetPass
            }
        ]
    },
    {
        path: "/*",
        element: <ErrorPage></ErrorPage>,
    }
]);