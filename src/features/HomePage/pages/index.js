import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import CardList from '@/components/CardList/CardList';
import Hero from '@/components/Hero/Hero';
import Footer from '@/layouts/components/Footer';
const HomePage = () => {
    return (_jsxs("div", { className: 'p-5', children: [_jsx(Hero, {}), _jsx(CardList, { title: 'Now Playing', category: 'now_playing' }), _jsx(CardList, { title: 'Top Rated', category: 'top_rated' }), _jsx(CardList, { title: 'Popular', category: 'popular' }), _jsx(CardList, { title: 'Upcoming', category: 'upcoming' }), _jsx(Footer, {})] }));
};
export default HomePage;
//# sourceMappingURL=index.js.map