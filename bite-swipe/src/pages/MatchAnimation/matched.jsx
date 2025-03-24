import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import anime from 'animejs/lib/anime.es.js';
import './matched.css';

const MatchAnimation = ({ isVisible, recipe, onClose }) => {
  
  const contentRef = useRef(null);
  const titleRef = useRef(null);
  const imageRef = useRef(null);
  const buttonsRef = useRef(null);
  const heartsContainerRef = useRef(null);
  const navigate = useNavigate();
  
  // Create hearts animation
  useEffect(() => {
    if (isVisible && contentRef.current) {
      //anime.js animation inserts
      anime.set(contentRef.current, {
        scale: 0.5,
        opacity: 0
      });
      
      anime.set(titleRef.current, {
        opacity: 0,
        translateY: -20
      });
      
      anime.set(imageRef.current, {
        opacity: 0,
        scale: 0.8
      });
      
      anime.set(buttonsRef.current, {
        opacity: 0,
        translateY: 20
      });


      //creates timeline
      const timeline = anime.timeline({
        easing: 'easeOutElastic(1, .6)'
      });
    

      timeline
        .add({
          targets: contentRef.current,
          scale: 1,
          opacity: 1,
          duration: 800
        })
        .add({
          targets: titleRef.current,
          opacity: 1,
          translateY: 0,
          duration: 600
        }, '-=400')
        .add({
          targets: imageRef.current,
          opacity: 1,
          scale: 1,
          duration: 800
        }, '-=400')
        .add({
          targets: buttonsRef.current,
          opacity: 1,
          translateY: 0,
          duration: 600
        }, '-=400')

        anime({
          targets: imageRef.current,
          scale:[1, 1.05, 1],
          duration: 1500,
          loop: true,
          easing: 'easeInOutQuad'
        });

         // Create floating hearts
      if (heartsContainerRef.current) {
        const container = heartsContainerRef.current;
        const containerRect = container.getBoundingClientRect();
        const centerX = containerRect.width / 2;
        const centerY = containerRect.height / 2;
        
        // Clear existing hearts
        container.innerHTML = '';

        const createHearts = () => {
          // Only create new hearts if the container is still mounted and visible
          if (!container || !isVisible) return;

        // Create new hearts
        for (let i = 0; i < 15; i++) {
          const heart = document.createElement('div');
          heart.classList.add('heart');

       // Random position and animation delay
        const angle = Math.random() * 2 * Math.PI;
        const distance = 30 + Math.random() * 80;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
               
        heart.style.left = `${centerX}px`;
        heart.style.top = `${centerY}px`;
        heart.style.width = `${10 + Math.random() * 15}px`;
        heart.style.height = `${10 + Math.random() * 15}px`;
               
        container.appendChild(heart);

        //animates each heart individually with anime.js
        anime({
          targets: heart,
          translateX: x,
          translateY: y,
          scale: [0, 1],
          opacity: [0, 1, 0],
          easing: 'easeOutCubic',
          duration: 3000,
          delay: Math.random() * 2000,
          complete: () => {
            // Remove heart after animation completes
            if (container.contains(heart)) {
              container.removeChild(heart);
            }
          }
        });
      }

      if (isVisible) {
        setTimeout(createHearts, 1000);
      }
    };

      createHearts();
    }
  }
  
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
    <div className={`match-overlay ${isVisible ? 'visible' : ''}`}>
      <div className="match-content" ref={contentRef}>
      <button className="match-close" onClick={onClose}>✕</button>
        <h1 className="match-title" ref={titleRef}>It's a Match!</h1>
        <div className="match-image-container">
        {/* for adding in the profile picture
         <img 
          src="/default-profile.jpg" 
          alt="Your profile"
          className="profile-image"
          /> */}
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