import { motion } from "framer-motion";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom"; // For navigation after animation
import "./SplashScreen.css";

export default function SplashScreen() {
  const navigate = useNavigate();

  // Animation settings
  const splashVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 5 } }, // Fade in effect
    exit: { opacity: 0, transition: { duration: 5 } },  // Fade out effect
  };

  useEffect(() => {
    setTimeout(() => {
      navigate("/login"); // Replace with the path where the main app should load
    }, 5000); // Wait for 5 seconds for the animation (2 seconds fade-in + 2 seconds fade-out)
  }, [navigate]);

  return (
    <motion.div
      className="splash-container"
      variants={splashVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <motion.h1
        className="splash-text"
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        transition={{ duration: 5 }} // Duration for scale animation
      >
        Bite-Swipe
      </motion.h1>
    </motion.div>
  );
}