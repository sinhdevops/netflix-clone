import { useQuery } from '@tanstack/react-query';
import http from '@/configs/axios.config';
const getMovieDetail = async ({ movieId }) => {
    const res = await http.get(`3/movie/${movieId}?language=en-US`);
    console.log('getMovieDetail response:', res);
    return res.data;
};
export const useGetMovieDetail = ({ movieId }) => {
    return useQuery({
        queryKey: ['get-movie-detail', movieId],
        queryFn: () => getMovieDetail({ movieId })
    });
};
//# sourceMappingURL=getMovieDetail.api.js.map