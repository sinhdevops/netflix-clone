import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
const PageWrapper = ({ children, title, documentTitle }) => {
    const { t } = useTranslation('common');
    useEffect(() => {
        if (title) {
            document.title = t(title);
        }
        else if (documentTitle) {
            document.title = t(documentTitle);
        }
    }, [title, documentTitle, t]);
    return (_jsxs(Suspense, { fallback: 'Loading...', children: [title && _jsx("h1", { className: 'mt-4 text-info', children: t(title) }), children] }));
};
export default PageWrapper;
//# sourceMappingURL=PageWrapper.js.map