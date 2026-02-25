'use client';

import { useRef, useEffect } from 'react';
import "./index.scss";
import MovieCard from "../MovieCard";
import { Content } from "../../types/movie";

interface Props {
    title: string;
    items: Content[];
    variant?: 'row' | 'grid';
    onMovieClick?: (movie: Content) => void;
}

export default function MovieList({ title, items, variant = 'row', onMovieClick }: Props) {
    const listRef = useRef<HTMLUlElement>(null);
    const scrollInterval = useRef<any>(null);

    useEffect(() => {
        if (variant === 'row' && listRef.current) {
            startAutoScroll();
        }
        return () => stopAutoScroll();
    }, [variant, items]);

    const startAutoScroll = () => {
        stopAutoScroll(); // Ensure no duplicate intervals
        scrollInterval.current = setInterval(() => {
            if (listRef.current) {
                const { scrollLeft, scrollWidth, clientWidth } = listRef.current;
                
                // If we reached the end, reset to start, otherwise scroll 1px
                if (scrollLeft + clientWidth >= scrollWidth - 1) {
                    listRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    listRef.current.scrollBy({ left: 2, behavior: 'auto' });
                }
            }
        }, 30); // 30ms for smooth slow scroll
    };

    const stopAutoScroll = () => {
        if (scrollInterval.current) {
            clearInterval(scrollInterval.current);
            scrollInterval.current = null;
        }
    };

    if (!items || items.length === 0) {
        return (
            <div className="movie-list-container">
                <h2 className="section-title">{title}</h2>
                <div className="loading">Carregando...</div>
            </div>
        );
    }

    return (
        <div className="movie-list-container">
            <h2 className="section-title">{title}</h2>
            <ul 
                className={`movie-list ${variant}`} 
                ref={listRef}
                onMouseEnter={stopAutoScroll}
                onMouseLeave={() => { if (variant === 'row') startAutoScroll(); }}
            >
                {items.map((item) =>
                    <MovieCard 
                        key={item.id}
                        movie={item}
                        onClick={() => onMovieClick && onMovieClick(item)}
                    />
                )}
            </ul>
        </div>
    );
}
