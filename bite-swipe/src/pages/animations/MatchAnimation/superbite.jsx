import React,{ useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import anime from 'animejs'; 
import './matched.css'; //matched.css will have the extended styling

const SuperBiteAnimation =({recipe, onClose}) => {
    const starsContainerRef = useRef(null);
    const contentRef = useRef(null)
    const titleRef = useRef(null)
    const imageRef = useRef(null)
    const navigate = useNavigate();

    const handleOutsideClick = (e) => {
        if (e.target.classList.contains('superbite-overlay')) {
          onClose();
        }
      };

return (<h1 className='superbite-title'> Super Bite! </h1>);
};

export default SuperBite;