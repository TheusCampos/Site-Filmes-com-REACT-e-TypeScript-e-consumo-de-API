'use client';

import { Content } from "../../types/movie";
import StarRating from "../StarRating";
import "./index.scss";


export interface Props {
    movie: Content;
    onClick?: () => void;
}

export default function MovieCard(props:Props) {
    const movie = props.movie;
    const title = movie.title || movie.name;
    const date = (movie.release_date || movie.first_air_date || '').substring(0, 4);

    return (
        <li className="movie-card" onClick={props.onClick}>
            <div className="movie-poster">
                <img src={`https://image.tmdb.org/t/p/original${movie.poster_path}`} alt={title} />
                <div className="overlay">
                    <button className="btn-details" onClick={(e) => {
                        e.stopPropagation();
                        props.onClick && props.onClick();
                    }}>Ver Detalhes</button>
                </div>
            </div>

            <div className="movie-infos">
                <p className="movie-title">
                    {title}
                </p>
                
                <div className="movie-meta">
                    <span className="movie-year">{date}</span>
                    {movie.vote_average > 0 && 
                        <div className="rating-container">
                             <StarRating rating={movie.vote_average} />
                        </div>
                    }
                </div>
            </div>
            
        </li>
    );
}