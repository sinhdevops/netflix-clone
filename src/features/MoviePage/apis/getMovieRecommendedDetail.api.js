import { useQuery } from '@tanstack/react-query';
import http from '@/configs/axios.config';
const getMovieRecommendedDetail = async ({ movieId }) => {
    const res = await http.get(`3/movie/${movieId}/recommendations?language=en-US&page=1`);
    return res.data.results;
};
export const useGetMovieRecommendedDetail = ({ movieId }) => {
    return useQuery({
        queryKey: ['get-movie-recommended-detail', movieId],
        queryFn: () => getMovieRecommendedDetail({ movieId })
    });
};
//# sourceMappingURL=getMovieRecommendedDetail.api.js.map