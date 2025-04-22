import { BrowserRouter as Router, Route, Routes, useLocation, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import LoadingScreen from "./pages/animations/LoadingAnimations/LoadingScreen.jsx";
import './styles/App.css';
import ThemeToggle from "./pages/DarkMode/ThemeToggle.jsx";
import SplashScreen from "./pages/animations/SplashScreen/SplashScreen.jsx"; 
import Navbar from "./pages/layout/Navbar/Navbar.jsx";
import Swipe from "./pages/features/Swipe/swipe.jsx";
import Scan from "./pages/features/Scan/scan.jsx";
import Pantry from "./pages/features/Pantry/pantry.jsx";
import Likes from "./pages/features/Likes/likes.jsx";
import Account from "./pages/auth/Account/account.jsx";
import Login from "./pages/auth/Login/login.jsx";
import SignUp from "./pages/auth/SignUp/signup.jsx";
import { RecipeProvider } from "./context/RecipeContext.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext";


function ProtectedRoute({ children }) {
  const { currentUser, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingScreen />;
  }

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

function Main({ darkMode, toggleDarkMode }) {
  const location = useLocation();
  const hideNavbar = location.pathname === "/login" || location.pathname === "/signup";

  useEffect(() => {
  }, [location]);

  return (
    <>
      {!hideNavbar && <Navbar />}
      {!hideNavbar && <ThemeToggle toggle={toggleDarkMode} isDark={darkMode} />}
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/swipe" element={<ProtectedRoute><Swipe /></ProtectedRoute>} />
        <Route path="/scan" element={<ProtectedRoute><Scan /></ProtectedRoute>} />
        <Route path="/pantry" element={<ProtectedRoute><Pantry /></ProtectedRoute>} />
        <Route path="/likes" element={<ProtectedRoute><Likes /></ProtectedRoute>} />
        <Route path="/account" element={<ProtectedRoute><Account /></ProtectedRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <div className={`theme-wrapper ${darkMode ? 'dark' : ''}`}>
      <Router>
        {showSplash ? (
          <SplashScreen />
        ) : (
          <AuthProvider>
            <RecipeProvider>
              <Main darkMode={darkMode} toggleDarkMode={() => setDarkMode(prev => !prev)} />
            </RecipeProvider>
          </AuthProvider>
        )}
      </Router>
    </div>
  );
}

function AppWithLoading() {
  const { loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <RecipeProvider>
      <Main />
    </RecipeProvider>
  );
}
export default App;