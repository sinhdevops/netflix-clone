export declare const PublicOutletRouter: () => import("react/jsx-runtime").JSX.Element;
interface IProtectedRouterProps {
    isAuth?: boolean;
    children?: React.ReactNode;
}
export declare const ProtectedRouter: React.FC<IProtectedRouterProps>;
declare const AppRouter: () => import("react/jsx-runtime").JSX.Element;
export default AppRouter;
