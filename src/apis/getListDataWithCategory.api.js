import http from '@/configs/axios.config';
import { useQuery } from '@tanstack/react-query';
const getListDataWithCategory = async ({ category }) => {
    const res = await http.get(`3/movie/${category}?language=en-US&page=1`);
    return res.data.results;
};
export const useGetListDataWithCategory = ({ category }) => {
    return useQuery({
        queryKey: ['get-list-data-with-category', category],
        queryFn: () => getListDataWithCategory({ category })
    });
};
//# sourceMappingURL=getListDataWithCategory.api.js.map