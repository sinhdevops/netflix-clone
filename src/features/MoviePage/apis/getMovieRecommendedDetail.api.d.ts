import { IMovie } from '@/@types/movie';
interface IGetMovieRecommendedDetail {
    movieId: string;
}
export declare const useGetMovieRecommendedDetail: ({ movieId }: IGetMovieRecommendedDetail) => import("@tanstack/react-query").UseQueryResult<IMovie[], unknown>;
export {};
