'use client';

import { useEffect, useState } from 'react';
import Navbar from "@/components/navbar";
import Hero from "@/components/Hero";
import MovieList from "@/components/MovieList";
import Modal from "@/components/Modal";
import { getMovies, getTVShows, getTopRated } from "@/services/api";
import { Content } from "@/types/movie";
import styles from "./page.module.css";

export default function Home() {
  const [movies, setMovies] = useState<Content[]>([]);
  const [tvShows, setTvShows] = useState<Content[]>([]);
  const [heroItem, setHeroItem] = useState<Content | null>(null);
  const [category, setCategory] = useState<'all' | 'movie' | 'tv'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedContent, setSelectedContent] = useState<Content | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [moviesData, tvData, topRated] = await Promise.all([
        getMovies(),
        getTVShows(),
        getTopRated()
      ]);
      
      const moviesWithMedia = moviesData.map((m: any) => ({ ...m, media_type: 'movie' }));
      const tvWithMedia = tvData.map((t: any) => ({ ...t, media_type: 'tv' }));
      
      setMovies(moviesWithMedia);
      setTvShows(tvWithMedia);
      
      // Set a random hero item from top rated
      if (topRated.length > 0) {
        setHeroItem(topRated[0]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (cat: 'all' | 'movie' | 'tv') => {
    setCategory(cat);
    
    // Update hero based on category if needed
    if (cat === 'movie' && movies.length > 0) {
      setHeroItem(movies[Math.floor(Math.random() * movies.length)]);
    } else if (cat === 'tv' && tvShows.length > 0) {
      setHeroItem(tvShows[Math.floor(Math.random() * tvShows.length)]);
    } else if (cat === 'all') {
      // Keep or reset random
    }
  };

  const handleMovieClick = (item: Content) => {
    setSelectedContent(item);
    setIsModalOpen(true);
  };

  const filteredMovies = movies.filter(m => 
    (m.title?.toLowerCase().includes(searchQuery.toLowerCase()) || 
     m.name?.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredTVShows = tvShows.filter(t => 
    (t.title?.toLowerCase().includes(searchQuery.toLowerCase()) || 
     t.name?.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <div className={styles.container}>
      <Navbar 
        onCategoryChange={handleCategoryChange} 
        onSearch={setSearchQuery}
      />
      
      {!searchQuery && <Hero item={heroItem} />}
      
      <div className={styles.contentWrapper} style={{ marginTop: searchQuery ? '100px' : '-80px' }}>
        {category === 'all' && (
          <>
            {filteredMovies.length > 0 && (
              <MovieList 
                title="Filmes Populares" 
                items={filteredMovies} 
                variant={searchQuery ? 'grid' : 'row'} 
                onMovieClick={handleMovieClick}
              />
            )}
            {filteredTVShows.length > 0 && (
              <MovieList 
                title="Séries Populares" 
                items={filteredTVShows} 
                variant={searchQuery ? 'grid' : 'row'} 
                onMovieClick={handleMovieClick}
              />
            )}
          </>
        )}
        
        {category === 'movie' && filteredMovies.length > 0 && (
          <MovieList 
            title="Filmes" 
            items={filteredMovies} 
            variant="grid" 
            onMovieClick={handleMovieClick}
          />
        )}
        
        {category === 'tv' && filteredTVShows.length > 0 && (
          <MovieList 
            title="Séries" 
            items={filteredTVShows} 
            variant="grid" 
            onMovieClick={handleMovieClick}
          />
        )}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        content={selectedContent} 
      />
    </div>
  );
}
