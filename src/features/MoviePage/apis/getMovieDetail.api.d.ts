interface IGetMovieDetail {
    movieId: string;
}
export declare const useGetMovieDetail: ({ movieId }: IGetMovieDetail) => import("@tanstack/react-query").UseQueryResult<any, unknown>;
export {};
