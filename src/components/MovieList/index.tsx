'use client';

import { useRef, useEffect, useCallback } from 'react';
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
    const listRef = useRef<HTMLUListElement>(null);
    const scrollInterval = useRef<ReturnType<typeof setInterval> | null>(null);

    const stopAutoScroll = useCallback(() => {
        if (scrollInterval.current) {
            clearInterval(scrollInterval.current);
            scrollInterval.current = null;
        }
    }, []);

    const startAutoScroll = useCallback(() => {
        stopAutoScroll();
        scrollInterval.current = setInterval(() => {
            const el = listRef.current;
            if (!el) return;
            const { scrollLeft, scrollWidth, clientWidth } = el;
            if (scrollLeft + clientWidth >= scrollWidth - 1) {
                el.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                el.scrollBy({ left: 2, behavior: 'auto' });
            }
        }, 30);
    }, [stopAutoScroll]);

    useEffect(() => {
        if (variant === 'row' && listRef.current) {
            startAutoScroll();
        }
        return () => {
            stopAutoScroll();
        };
    }, [variant, items, startAutoScroll, stopAutoScroll]);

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
