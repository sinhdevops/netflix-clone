import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useGetRecommendedMovies } from '@/apis/getRecommendedMovies.api';
import { Link } from 'react-router-dom';
const RecommendedMovies = ({ movieTitles }) => {
    const { data: movies, isLoading } = useGetRecommendedMovies({
        search: movieTitles
    });
    if (isLoading) {
        return _jsx("p", { children: "Loading..." });
    }
    return (_jsx("div", { className: 'grid grid-cols-2 md:grid-cols-5 gap-4', children: movies?.length &&
            movies.map((movie) => (_jsxs(Link, { to: `/movie/${movie.id}`, className: 'bg-[#232323] rounded-lg overflow-hidden', children: [movie.posterPath ? (_jsx("img", { src: `https://image.tmdb.org/t/p/w300${movie.posterPath}`, className: 'w-full h-48 object-cover' })) : (_jsx(_Fragment, { children: "No Image" })), _jsxs("div", { className: 'p-2', children: [_jsx("h3", { className: 'text-sm font-semibold text-white truncate', children: movie.title }), _jsx("p", { className: 'text-xs text-gray-400', children: movie.releaseDate ? movie.releaseDate.slice(0, 4) : 'N/A' })] })] }, movie.id))) }));
};
export default RecommendedMovies;
//# sourceMappingURL=RecommendedMovies.js.map