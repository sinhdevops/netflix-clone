import { useQuery } from '@tanstack/react-query';
import http from '@/configs/axios.config';
const getRecommendedMovies = async ({ search }) => {
    const res = await http.get(`https://api.themoviedb.org/3/search/movie?query=${search}&include_adult=false&language=en-US&page=1`);
    return res.data.results;
};
export const useGetRecommendedMovies = ({ search }) => {
    return useQuery({
        queryKey: ['get-movie-recommendations', search],
        queryFn: () => getRecommendedMovies({ search })
    });
};
//# sourceMappingURL=getRecommendedMovies.api.js.map