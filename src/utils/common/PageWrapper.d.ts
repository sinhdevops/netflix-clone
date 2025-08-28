import { resources } from '@/locales/configs';
interface PageWrapperProps {
    children: React.ReactNode;
    title?: keyof typeof resources.en.common;
    documentTitle?: keyof typeof resources.en.common;
}
declare const PageWrapper: React.FC<PageWrapperProps>;
export default PageWrapper;
