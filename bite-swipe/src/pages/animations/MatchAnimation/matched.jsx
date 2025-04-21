// matched.jsx
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import anime from 'animejs';
import './matched.css';

const MatchAnimation = ({ recipe, onClose, onViewRecipe, onSuperBite }) => {
  const [showSuperBiteEffect, setShowSuperBiteEffect] = useState(false);
  const heartsContainerRef = useRef(null);
  const userHeartsContainerRef = useRef(null);
  const starsContainerRef = useRef(null);
  const contentRef = useRef(null);
  const titleRef = useRef(null);
  const imageRef = useRef(null);
  const buttonsRef = useRef(null);
  const userBubbleRef = useRef(null);
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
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

  // Create hearts animation for both recipe and user
  const createHeartsAnimation = (container) => {
    if (!container) return [];
    
    const containerRect = container.getBoundingClientRect();
    const centerX = containerRect.width / 2;
    const centerY = containerRect.height / 2;
    
    // Clear existing hearts
    container.innerHTML = '';
    
    // Create new hearts
    const hearts = [];
    for (let i = 0; i < 10; i++) {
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
    
    return hearts;
  };

  // Create hearts animation
  useEffect(() => {
    // Store refs in local variables to use in cleanup
    const contentRefValue = contentRef.current;
    const titleRefValue = titleRef.current;
    const imageRefValue = imageRef.current;
    const userBubbleRefValue = userBubbleRef.current; 
    const buttonsRefValue = buttonsRef.current;
    const heartsContainerRefValue = heartsContainerRef.current;
    const userHeartsContainerRefValue = userHeartsContainerRef.current;

    // Create hearts for recipe
    const recipeHearts = createHeartsAnimation(heartsContainerRefValue);
    
    // Create hearts for user
    const userHearts = createHeartsAnimation(userHeartsContainerRefValue);

    // Animate the user bubble
    if (userBubbleRefValue) {
      anime({
        targets: userBubbleRefValue,
        scale: [0, 1],
        opacity: [0, 1],
        translateX: [50, 0],
        easing: 'spring(1, 80, 10, 0)',
        duration: 600,
        delay: 300
      });
    }

    // Cleanup function
    return () => {
      [...recipeHearts, ...userHearts].forEach(heart => heart && heart.remove());
      anime.remove([
        contentRefValue,
        titleRefValue,
        imageRefValue,
        userBubbleRefValue,
        buttonsRefValue
      ]);
      if (heartsContainerRefValue) {
        heartsContainerRefValue.innerHTML = '';
      }
      if (userHeartsContainerRefValue) {
        userHeartsContainerRefValue.innerHTML = '';
      }
    };
  }, []);
  
  if (!recipe) return null;

  // Get user's profile picture or placeholder
  const userPhotoURL = currentUser?.photoURL || "/batman.jpg";
  
  return (
    <div className="match-overlay visible" onClick={handleOutsideClick}>
      <div className="match-content" ref={contentRef}>
        <button className="match-close" onClick={onClose}>✕</button>
        <h1 className="match-title" ref={titleRef}>It's a Match!</h1>
        
        <div className="match-images-container">
          {/* Recipe Image */}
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
          
          {/* User Bubble */}
          <div className="user-bubble" ref={userBubbleRef}>
            <div className="speech-bubble">Yum!</div>
            <img 
              src={userPhotoURL} 
              alt="You"
              className="user-image"
            />
            <div className="user-hearts" ref={userHeartsContainerRef}></div>
          </div>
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