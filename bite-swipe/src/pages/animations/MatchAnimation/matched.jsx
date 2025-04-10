import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import anime from 'animejs';
import './matched.css';

const MatchAnimation = ({ recipe, onClose, onViewRecipe, onSuperBite }) => {
  const [showSuperBiteEffect, setShowSuperBiteEffect] = useState(false);
  const heartsContainerRef = useRef(null);
  const starsContainerRef = useRef(null);
  const contentRef = useRef(null);
  const titleRef = useRef(null);
  const imageRef = useRef(null);
  const buttonsRef = useRef(null);
  const navigate = useNavigate();
  
  const handleOutsideClick = (e) => {
    if (e.target.classList.contains('match-overlay')) {
      onClose();
    }
  };
  
    // Handle Super Bite button click
    const handleSuperBite = () => {
      if (onSuperBite && recipe) {
        onSuperBite(recipe);
        setShowSuperBiteEffect(true);
        
        // Create gold star burst animation
        createStarBurst();
        
        // Change title text
        if (titleRef.current) {
          titleRef.current.textContent = "Super Bite!";
          titleRef.current.classList.add('super-bite-title');
        }
        
        // Add golden glow to the image
        if (imageRef.current) {
          imageRef.current.classList.add('super-bite-image');
        }
      }
    };
    
    // Create star burst animation
    const createStarBurst = () => {
      if (!starsContainerRef.current) return;
      
      const container = starsContainerRef.current;
      const containerRect = container.getBoundingClientRect();
      const centerX = containerRect.width / 2;
      const centerY = containerRect.height / 2;
      
      // Clear container
      container.innerHTML = '';
      
      // Create stars
      for (let i = 0; i < 20; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random position and animation
        const angle = Math.random() * 2 * Math.PI;
        const distance = 30 + Math.random() * 100;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        star.style.setProperty('--x', `${x}px`);
        star.style.setProperty('--y', `${y}px`);
        star.style.left = `${centerX}px`;
        star.style.top = `${centerY}px`;
        star.style.animationDelay = `${Math.random() * 0.5}s`;
        
        container.appendChild(star);
      }
    };


  // Create hearts animation
  useEffect(() => {
    if (!heartsContainerRef.current) return;

    const container = heartsContainerRef.current;
    const containerRect = container.getBoundingClientRect();
    const centerX = containerRect.width / 2;
    const centerY = containerRect.height / 2;
    
    // Store refs in local variables to use in cleanup
    const contentRefValue = contentRef.current;
    const titleRefValue = titleRef.current;
    const imageRefValue = imageRef.current;
    const buttonsRefValue = buttonsRef.current;

    // Clear existing hearts, hurray!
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
      anime.remove([
        contentRefValue,
        titleRefValue,
        imageRefValue,
        buttonsRefValue
      ]);
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);
  
  if (!recipe) return null;
  
  return (
    <div className="match-overlay visible" onClick={handleOutsideClick}>
      <div className="match-content" ref={contentRef}>
        <button className="match-close" onClick={onClose}>✕</button>
        <h1 className="match-title" ref={titleRef}>It's a Match!</h1>
        <div className="match-image-container">
          <img 
            src={recipe.strMealThumb} 
            alt={recipe.strMeal}
            className="match-image"
            ref={imageRef}
          />
          <div className="match-hearts" ref={heartsContainerRef}></div>
          <div className="match-stars" ref={starsContainerRef}></div>
        </div>
        <div className="match-buttons" ref={buttonsRef}>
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
            className="match-button super-bite-button"
            // placeholder until full implementation
            onClick={handleSuperBite}
            disabled={showSuperBiteEffect}
            >
              Super Bite ⭐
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