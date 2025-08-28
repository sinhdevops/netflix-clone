import { jsx as _jsx } from "react/jsx-runtime";
import { PUBLIC_URL } from '@/utils/constants/urls';
import HomePage from '@/features/HomePage/pages';
import MoviePage from '@/features/MoviePage/pages/MoviePage';
import LoginPage from '@/features/auth/pages/LoginPage';
import RegisterPage from '@/features/auth/pages/RegisterPage';
export const publicRoutes = [
    {
        documentTitle: 'title_home_page',
        path: PUBLIC_URL.HOME,
        page: _jsx(HomePage, {})
    },
    {
        documentTitle: 'title_home_page',
        path: PUBLIC_URL.MOVIE,
        page: _jsx(MoviePage, {})
    },
    {
        documentTitle: 'title_sign_in',
        path: PUBLIC_URL.LOGIN,
        page: _jsx(LoginPage, {})
    },
    {
        documentTitle: 'title_sign_up',
        path: PUBLIC_URL.SIGNUP,
        page: _jsx(RegisterPage, {})
    }
];
//# sourceMappingURL=publicRoutes.js.map