import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Bookmark, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useGetListHero } from '@/apis/getListHero.api';
const Hero = () => {
    const { data: movie } = useGetListHero();
    console.log(movie);
    if (!movie) {
        return _jsx("p", { children: "Loading..." });
    }
    return (_jsxs("div", { className: 'text-white relative', children: [_jsx("img", { src: `https://image.tmdb.org/t/p/original${movie[0].backdropPath}`, alt: 'bg-img', className: 'w-full rounded-2xl h-[480px] object-center object-cover' }), _jsxs("div", { className: 'flex space-x-2 md:space-x-4 absolute bottom-3 left-4 md:bottom-8 md:left-10 font-medium', children: [_jsxs("button", { className: 'flex justify-center items-center bg-white  hover:bg-gray-200 text-[#e50914] py-3 px-4 rounded-full cursor-pointer text-sm md:text-base', children: [_jsx(Bookmark, { className: 'mr-2 w-4 h-5 md:w-5 md:h-5' }), " Save for Later"] }), _jsx(Link, { to: `/movie/${movie[0].id}`, children: _jsxs("button", { className: 'flex justify-center items-center bg-[#e50914]  text-white py-3 px-4 rounded-full cursor-pointer text-sm md:text-base', children: [_jsx(Play, { className: 'mr-2 w-4 h-5 md:w-5 md:h-5' }), " Watch Now"] }) })] })] }));
};
export default Hero;
//# sourceMappingURL=Hero.js.map