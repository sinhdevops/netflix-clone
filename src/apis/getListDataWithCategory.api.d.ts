import { IMovie } from '@/@types/movie';
interface IGetListDataWithCategory {
    category: string;
}
export declare const useGetListDataWithCategory: ({ category }: IGetListDataWithCategory) => import("@tanstack/react-query").UseQueryResult<IMovie[], unknown>;
export {};
