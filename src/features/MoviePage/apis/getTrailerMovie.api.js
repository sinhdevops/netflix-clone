import { useQuery } from '@tanstack/react-query';
import http from '@/configs/axios.config';
const getTrailerMovie = async ({ movieId }) => {
    const res = await http.get(`3/movie/${movieId}/videos?language=en-US`);
    const trailer = res.data.results?.find((vid) => vid.site === 'YouTube' && vid.type === 'Trailer');
    return trailer;
};
export const useGetTrailerMovie = ({ movieId }) => {
    return useQuery({
        queryKey: ['get-trailer-movie', movieId],
        queryFn: () => getTrailerMovie({ movieId })
    });
};
//# sourceMappingURL=getTrailerMovie.api.js.map