import { useQuery } from '@tanstack/react-query';
import http from '@/configs/axios.config';
const getListHero = async () => {
    const res = await http.get(`3/movie/upcoming?language=en-US&page=1`);
    return res.data.results;
};
export const useGetListHero = () => {
    return useQuery({
        queryKey: ['get-list-hero'],
        queryFn: () => getListHero()
    });
};
//# sourceMappingURL=getListHero.api.js.map