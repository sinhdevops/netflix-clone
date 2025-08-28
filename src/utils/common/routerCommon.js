import { jsx as _jsx } from "react/jsx-runtime";
import React from 'react';
import { Route } from 'react-router-dom';
import DefaultLayout from '@/layouts/DefaultLayout';
import PageWrapper from './PageWrapper';
import LogoutRequiredLayout from '@/layouts/LogoutRequiredLayout';
const renderRoutes = (routes) => {
    return routes.map((route) => {
        let Layout;
        if (route.layout === undefined) {
            Layout = DefaultLayout;
        }
        else if (route.layout === null) {
            Layout = React.Fragment;
        }
        else {
            Layout = route.layout;
        }
        let { path } = route;
        if (route.params) {
            path = `${route.path}/${route.params}`;
        }
        return (_jsx(Route, { path: path, element: route.logoutRequired ? (_jsx(LogoutRequiredLayout, { children: _jsx(Layout, { children: _jsx(PageWrapper, { title: route.title, documentTitle: route.documentTitle, children: route.page }) }) })) : (_jsx(Layout, { children: _jsx(PageWrapper, { title: route.title, documentTitle: route.documentTitle, children: route.page }) })) }, route.path));
    });
};
export default renderRoutes;
//# sourceMappingURL=routerCommon.js.map