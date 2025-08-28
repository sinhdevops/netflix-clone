import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Play } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useGetMovieRecommendedDetail } from '../apis/getMovieRecommendedDetail.api';
import { useGetMovieDetail } from '../apis/getMovieDetail.api';
import { useGetTrailerMovie } from '../apis/getTrailerMovie.api';
const MoviePage = () => {
    const { id } = useParams();
    const { data: recommendations } = useGetMovieRecommendedDetail({
        movieId: String(id)
    });
    console.log(recommendations);
    const { data: movie } = useGetMovieDetail({
        movieId: String(id)
    });
    const { data: trailerMovie } = useGetTrailerMovie({
        movieId: String(id)
    });
    if (!movie) {
        return (_jsx("div", { className: 'flex items-center justify-center h-screen', children: _jsx("span", { className: 'text-xl text-red-500', children: "Loading..." }) }));
    }
    return (_jsxs("div", { className: 'min-h-screen bg-[#181818] text-white', children: [_jsxs("div", { className: 'relative h-[60vh] flex item-end', style: {
                    backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdropPath})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }, children: [_jsx("div", { className: 'absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent' }), _jsxs("div", { className: 'relative z-10 flex items-end p-8 gap-8', children: [_jsx("img", { src: `https://image.tmdb.org/t/p/original${movie.posterPath}`, className: 'rounded-lg shadow-lg w-48 hidden md:block' }), _jsxs("div", { children: [_jsx("h1", { className: 'text-4xl font-bold mb-2', children: movie.title }), _jsxs("div", { className: 'flex items-center gap-4 mb-2', children: [_jsxs("span", { children: ["\u2B50 ", movie.voteAverage?.toFixed(1)] }), _jsx("span", { children: movie.releaseDate }), _jsxs("span", { children: [movie.runtime, " min"] })] }), _jsx("div", { className: 'flex flex-wrap gap-2 mb-4', children: movie.genres.map((genre) => (_jsx("span", { className: 'bg-gray-800 px-3 py-1 rounded-full text-sm', children: genre.name }, genre.name))) }), _jsx("p", { className: 'max-w-2xl text-gray-200', children: movie.overview }), _jsx(Link, { to: `https://www.youtube.com/watch?v=${trailerMovie.key}`, target: '_blank', children: _jsxs("button", { className: 'flex justify-center items-center bg-[#e50914]  text-white py-3 px-4 rounded-full cursor-pointer text-sm md:text-base mt-2 md:mt-4', children: [_jsx(Play, { className: 'mr-2 w-4 h-5 md:w-5 md:h-5' }), " Watch Now"] }) })] })] })] }), _jsxs("div", { className: 'p-8', children: [_jsx("h2", { className: 'text-2xl font-semibold mb-4', children: "Details" }), _jsxs("div", { className: 'bg-[#232323] rounded-lg shadow-lg p-6 flex flex-col md:flex-row gap-8', children: [_jsx("div", { className: 'flex-1', children: _jsxs("ul", { className: 'text-gray-300 space-y-3', children: [_jsxs("li", { children: [_jsx("span", { className: 'font-semibold text-white', children: "Status: " }), _jsx("span", { className: 'ml-2', children: movie.status })] }), _jsxs("li", { children: [_jsx("span", { className: 'font-semibold text-white', children: "Release Date: " }), _jsx("span", { className: 'ml-2', children: movie.release_date })] }), _jsxs("li", { children: [_jsx("span", { className: 'font-semibold text-white', children: "Original Language:" }), _jsx("span", { className: 'ml-2', children: movie.original_language?.toUpperCase() })] }), _jsxs("li", { children: [_jsx("span", { className: 'font-semibold text-white', children: "Budget: " }), _jsx("span", { className: 'ml-2', children: movie.budget ? `$${movie.budget.toLocaleString()}` : 'N/A' })] }), _jsxs("li", { children: [_jsx("span", { className: 'font-semibold text-white', children: "Revenue:" }), ' ', _jsx("span", { className: 'ml-2', children: movie.revenue ? `$${movie.revenue.toLocaleString()}` : 'N/A' })] }), _jsxs("li", { children: [_jsx("span", { className: 'font-semibold text-white', children: "Production Companies:" }), _jsx("span", { className: 'ml-2', children: movie.productionCompanies &&
                                                        movie.productionCompanies.length > 0
                                                        ? movie.productionCompanies
                                                            .map((c) => c.name)
                                                            .join(', ')
                                                        : 'N/A' })] }), _jsxs("li", { children: [_jsx("span", { className: 'font-semibold text-white', children: "Countries:" }), _jsx("span", { className: 'ml-2', children: movie.productionCountries &&
                                                        movie.productionCountries.length > 0
                                                        ? movie.productionCountries
                                                            .map((c) => c.name)
                                                            .join(', ')
                                                        : 'N/A' })] }), _jsxs("li", { children: [_jsx("span", { className: 'font-semibold text-white', children: "Spoken Languages:" }), _jsx("span", { className: 'ml-2', children: movie.spokenLanguages && movie.spokenLanguages.length > 0
                                                        ? movie.spokenLanguages
                                                            .map((l) => l.englishName)
                                                            .join(', ')
                                                        : 'N/A' })] })] }) }), _jsxs("div", { className: 'flex-1', children: [_jsx("h3", { className: 'font-semibold text-white mb-2', children: "Tagline" }), _jsx("p", { className: 'italic text-gray-400 mb-6', children: movie.tagline || 'No tagline available.' }), _jsx("h3", { className: 'font-semibold text-white mb-2', children: "Overview" }), _jsx("p", { className: 'text-gray-200', children: movie.overview })] })] })] }), recommendations?.length && (_jsxs("div", { className: 'p-8', children: [_jsx("h2", { className: 'text-2xl font-semibold mb-4', children: "You might also like..." }), _jsx("div", { className: 'grid grid-cols-2 md:grid-cols-5 gap-4', children: recommendations.slice(0, 10).map((rec) => (_jsx("div", { className: 'bg-[#232323] rounded-lg overflow-hidden hover:scale-105 transition', children: _jsxs(Link, { to: `/movie/${rec.id}`, children: [_jsx("img", { src: `https://image.tmdb.org/t/p/w300${rec.posterPath}`, className: 'w-full h-48 object-cover' }), _jsxs("div", { className: 'p-2', children: [_jsx("h3", { className: 'text-sm font-semibold', children: rec.title }), _jsx("span", { className: 'text-xs text-gray-400', children: rec.releaseDate?.slice(0, 4) })] })] }) }, rec.id))) })] }))] }));
};
export default MoviePage;
//# sourceMappingURL=MoviePage.js.map