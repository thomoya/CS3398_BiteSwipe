import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import anime from 'animejs/lib/anime.es.js';
import './matched.css';

const MatchAnimation = ({ recipe, onClose, onViewRecipe }) => {
  const heartsContainerRef = useRef(null);
  const navigate = useNavigate();
  
  // Create hearts animation
  useEffect(() => {
    if (!heartsContainerRef.current) return;

    const container = heartsContainerRef.current;
    const containerRect = container.getBoundingClientRect();
    const centerX = containerRect.width / 2;
    const centerY = containerRect.height / 2;
    
    // Clear existing hearts
    container.innerHTML = '';
    
    // Create new hearts
    const hearts = [];
    for (let i = 0; i < 15; i++) {
      const heart = document.createElement('div');
      heart.classList.add('heart');
      
      // Random position and animation delay
      const angle = Math.random() * 2 * Math.PI;
      const distance = 30 + Math.random() * 80;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      
      heart.style.setProperty('--x', `${x}px`);
      heart.style.setProperty('--y', `${y}px`);
      heart.style.left = `${centerX}px`;
      heart.style.top = `${centerY}px`;
      heart.style.animationDelay = `${Math.random() * 0.5}s`;
      heart.style.width = `${10 + Math.random() * 15}px`;
      heart.style.height = `${10 + Math.random() * 15}px`;
      
      container.appendChild(heart);
      hearts.push(heart);
    }

    // Cleanup function
    return () => {
      hearts.forEach(heart => heart.remove());
    };
  }, []);
  
  return () => {
    anime.remove([
      contentRef.current,
      titleRef.current,
      imageRef.current,
      buttonsRef.current
    ]);

    if (heartsContainerRef.current) {
      heartsContainerRef.current.innerHTML = '';
    }
  };
}, [isVisible]);
  
  if (!recipe) return null;
  
  return (
    <div className="match-overlay visible">
      <div className="match-content">
        <button className="match-close" onClick={onClose}>✕</button>
        <h1 className="match-title">It's a Match!</h1>
        <div className="match-image-container">
          <img 
            src={recipe.strMealThumb} 
            alt={recipe.strMeal}
            className="match-image"
          />
          <div className="match-hearts" ref={heartsContainerRef}></div>
        </div>
        <div className="match-buttons">
          <button 
            className="match-button view-recipe-button"
            onClick={() => {
              onClose();
              navigate('/likes');
            }}
          >
            View Recipe
          </button>
          <button 
            className="match-button continue-button"
            onClick={onClose}
          >
            Continue Swiping
          </button>
        </div>
      </div>
    </div>
  );
};

export default MatchAnimation;