import { IMovie } from '@/@types/movie';
interface IGetRecommendedMovies {
    search: string;
}
export declare const useGetRecommendedMovies: ({ search }: IGetRecommendedMovies) => import("@tanstack/react-query").UseQueryResult<IMovie[], unknown>;
export {};
