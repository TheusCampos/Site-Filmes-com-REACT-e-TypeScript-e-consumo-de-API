'use client';

import { useEffect, useState } from 'react';
import { IoMdClose } from 'react-icons/io';
import { FaStar } from 'react-icons/fa';
import { getVideos } from '@/services/api';
import { Content } from '@/types/movie';
import './index.scss';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    content: Content | null;
}

export default function Modal({ isOpen, onClose, content }: Props) {
    const [videoKey, setVideoKey] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen && content) {
            fetchVideo();
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        } else {
            setVideoKey(null);
            document.body.style.overflow = 'unset';
        }
        
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, content]);

    const fetchVideo = async () => {
        if (!content) return;
        
        setLoading(true);
        const type = content.media_type || 'movie';
        const videos = await getVideos(content.id, type);
        
        // Find trailer
        const trailer = videos.find((v: any) => v.type === 'Trailer' && v.site === 'YouTube');
        // If no trailer, find any video
        const anyVideo = videos.find((v: any) => v.site === 'YouTube');
        
        if (trailer) {
            setVideoKey(trailer.key);
        } else if (anyVideo) {
            setVideoKey(anyVideo.key);
        } else {
            setVideoKey(null);
        }
        setLoading(false);
    };

    if (!isOpen || !content) return null;

    const title = content.title || content.name;
    const date = (content.release_date || content.first_air_date || '').substring(0, 4);
    const rating = content.vote_average ? content.vote_average.toFixed(1) : "N/A";

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>
                    <IoMdClose />
                </button>

                <div className="modal-video-container">
                    {loading ? (
                        <div className="no-video">Carregando trailer...</div>
                    ) : videoKey ? (
                        <iframe
                            src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&rel=0`}
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <div className="no-video">Trailer não disponível</div>
                    )}
                </div>

                <div className="modal-info">
                    <h2>{title}</h2>
                    <div className="modal-meta">
                        <span className="rating">
                            <FaStar /> {rating}/10
                        </span>
                        <span>•</span>
                        <span className="year">{date}</span>
                        <span>•</span>
                        <span>{content.media_type === 'tv' ? 'Série' : 'Filme'}</span>
                    </div>
                    <p className="modal-description">
                        {content.overview || "Sem descrição disponível."}
                    </p>
                </div>
            </div>
        </div>
    );
}
