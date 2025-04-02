import { BrowserRouter as Router, Route, Routes, useLocation, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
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
    return <div>Loading...</div>;
  }

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

function Main() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/login" || location.pathname === "/signup";

  useEffect(() => {
    // This will trigger a re-render when the location changes
  }, [location]);

  return (
    <>
      {!hideNavbar && <Navbar />}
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
  const [showSplash, setShowSplash] = useState(true); // State to manage splash screen visibility

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false); // Hide splash screen after 3 seconds
    }, 5000); // Change this duration if needed

    return () => clearTimeout(timer); // Clean up timer on unmount
  }, []);

  return (
    <Router>
      {showSplash ? (
        <SplashScreen />
      ) : (
        <AuthProvider>
         <RecipeProvider>
            <Main />
          </RecipeProvider>
        </AuthProvider>
      )}
    </Router>
  );
}

export default App;