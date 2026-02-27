import { FaStar } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa6";
import "./index.scss";

export interface Props {
    rating: number;
}

export default function StarRating(props:Props) {
    const numStars = Math.round(props.rating / 2); // Convertendo a classificação para uma escala de 5 estrelas 

    const fullStars = [];
    const emptyStars = [];

    for (let i = 0; i < 5; i++) {
        if (i < numStars) {
            fullStars.push(i);
        } else {
            emptyStars.push(i);
        }
    }

    return (
        <div className="star-rating">
            {fullStars.map(index => <FaStar key={index} className="full-star" />)}
            {emptyStars.map(index => <FaRegStar key={index} className="empty-star" />)}
        </div>
    );
}