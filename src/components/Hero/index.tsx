'use client';

import { Content } from "@/types/movie";
import "./index.scss";
import { FaPlay, FaInfoCircle, FaStar } from "react-icons/fa";
import Image from "next/image";

interface Props {
    item: Content | null;
}

export default function Hero({ item }: Props) {
    if (!item) return <div className="hero-skeleton">Carregando...</div>;

    const title = item.title || item.name;
    const date = (item.release_date || item.first_air_date || '').substring(0, 4);
    const rating = item.vote_average ? item.vote_average.toFixed(1) : "N/A";

    return (
        <div className="hero">
            <Image
                src={`https://image.tmdb.org/t/p/w1280${item.backdrop_path}`}
                alt={title || ""}
                fill
                sizes="100vw"
                priority
                style={{ objectFit: "cover" }}
            />
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="hero-title">{title}</h1>
                
                <div className="hero-meta">
                    <span className="rating">
                        <FaStar className="star-icon" /> {rating}/10
                    </span>
                    <span className="separator">•</span>
                    <span className="year">{date}</span>
                    <span className="separator">•</span>
                    <span className="type">{item.media_type === 'tv' ? 'Série' : 'Filme'}</span>
                </div>

                <p className="hero-overview">
                    {item.overview?.length > 200 ? item.overview.substring(0, 200) + '...' : item.overview}
                </p>

                <div className="hero-actions">
                    <button className="btn-play">
                        <FaPlay className="icon" /> Assistir Trailer
                    </button>
                    <button className="btn-more">
                        <FaInfoCircle className="icon" /> Mais Informações
                    </button>
                </div>
            </div>
        </div>
    );
}
