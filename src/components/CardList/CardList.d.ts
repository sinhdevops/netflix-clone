import 'swiper/css';
interface CardListProps {
    title: string;
    category: 'popular' | 'top_rated' | 'upcoming' | 'now_playing';
}
declare const CardList: ({ title, category }: CardListProps) => import("react/jsx-runtime").JSX.Element;
export default CardList;
