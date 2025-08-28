import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import renderRoutes from '@/utils/common/routerCommon';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { publicRoutes } from './publicRoutes/publicRoutes';
export const PublicOutletRouter = () => {
    return _jsx(Outlet, {});
};
export const ProtectedRouter = ({ isAuth, children }) => {
    // Trường hợp BE đang deploy
    if (isAuth === undefined)
        return children || _jsx(Outlet, {});
    localStorage.removeItem('friendlyRedirect');
    if (!isAuth) {
        localStorage.setItem('friendlyRedirect', window.location.pathname);
        return _jsx(Navigate, { to: '' });
    }
    return children || _jsx(Outlet, {});
};
const AppRouter = () => {
    return (_jsx(_Fragment, { children: _jsx(BrowserRouter, { children: _jsx(Routes, { children: _jsx(Route, { element: _jsx(PublicOutletRouter, {}), children: renderRoutes(publicRoutes) }) }) }) }));
};
export default AppRouter;
//# sourceMappingURL=index.js.map