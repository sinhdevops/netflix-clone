import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Link } from 'react-router-dom';
import { useGetListDataWithCategory } from '@/apis/getListDataWithCategory.api';
const CardList = ({ title, category }) => {
    const { data } = useGetListDataWithCategory({ category });
    console.log('CardList data:', data);
    return (_jsxs("div", { className: 'text-white md:px-4', children: [_jsx("h2", { className: 'pt-10 pb-5 text-lg font-medium', children: title }), _jsx(Swiper, { slidesPerView: 'auto', spaceBetween: 10, className: 'mySwiper', children: data?.length &&
                    data.map((item, index) => (_jsx(SwiperSlide, { className: 'max-w-72', children: _jsxs(Link, { to: `/movie/${item.id}`, children: [_jsx("img", { src: `https://image.tmdb.org/t/p/w500/${item.backdropPath}`, alt: '', className: 'h-44 w-full object-center object-cover' }), _jsx("p", { className: 'text-center pt-2', children: item.originalTitle })] }) }, index))) })] }));
};
export default CardList;
//# sourceMappingURL=CardList.js.map