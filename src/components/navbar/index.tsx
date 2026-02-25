'use client';

import "./index.scss";
import { useState } from 'react';
import { IoMdMenu, IoMdClose } from 'react-icons/io';

interface Props {
  onCategoryChange: (category: 'all' | 'movie' | 'tv') => void;
  onSearch: (query: string) => void;
}

export default function Navbar({ onCategoryChange, onSearch }: Props) {
  const [active, setActive] = useState<'all' | 'movie' | 'tv'>('all');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleCategoryClick = (category: 'all' | 'movie' | 'tv') => {
    setActive(category);
    onCategoryChange(category);
    setIsMenuOpen(false); // Close menu on selection
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h1>MOVIES APP</h1>
      </div>

      <button 
        className="navbar-toggle" 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={isMenuOpen}
      >
        {isMenuOpen ? <IoMdClose /> : <IoMdMenu />}
      </button>

      <div className={`navbar-menu ${isMenuOpen ? 'open' : ''}`}>
        <ul className="navbar-links">
          <li 
            className={active === 'all' ? 'active' : ''} 
            onClick={() => handleCategoryClick('all')}
          >
            Início
          </li>
          <li 
            className={active === 'movie' ? 'active' : ''} 
            onClick={() => handleCategoryClick('movie')}
          >
            Filmes
          </li>
          <li 
            className={active === 'tv' ? 'active' : ''} 
            onClick={() => handleCategoryClick('tv')}
          >
            Séries
          </li>
        </ul>
        <div className="navbar-search">
          <input 
            type="text" 
            placeholder="Search..." 
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>
    </nav>
  );
}
