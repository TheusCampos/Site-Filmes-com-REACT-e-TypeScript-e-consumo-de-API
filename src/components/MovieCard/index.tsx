'use client';

import { Content } from "../../types/movie";
import StarRating from "../StarRating";
import "./index.scss";
import Image from "next/image";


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
                <Image
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={title || ""}
                    fill
                    sizes="(max-width: 768px) 40vw, (max-width: 1200px) 25vw, 200px"
                    style={{ objectFit: "cover" }}
                    priority={false}
                />
                <div className="overlay">
                    <button className="btn-details" onClick={(e) => {
                        e.stopPropagation();
                        if (props.onClick) props.onClick();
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
