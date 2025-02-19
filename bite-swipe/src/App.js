import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
//import { onAuthStateChanged } from "firebase/auth";
//import { useEffect, useState } from "react";
//import { auth } from "./firebase";
import Navbar from "./Navbar.jsx";
import Swipe from "./pages/swipe.jsx";
import Scan from "./pages/scan.jsx";
import Pantry from "./pages/pantry.jsx";
import Likes from "./pages/likes.jsx";
import Account from "./pages/account.jsx";
import Home from "./pages/home.jsx";
import Login from "./pages/login.jsx";
import SignUp from "./pages/signup.jsx";


//saving protected route component for later
//commented out so people can navigate out of it
//by just taking out "/login"
const ProtectedRoute = ({ children }) => {
  // const [user, setUser] = useState(null);
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
  //     setUser(currentUser);
  //     setLoading(false);
  //   });

  //   return () => unsubscribe();
  // }, []);

  // if (loading) {
  //   return <div>Loading...</div>;
  // }

  // if (!user) {
  //   return <Navigate to="/login" />;
  // }

  return children;
};

//Layout component with navbar
const LayoutWithNavbar = ({ children }) => {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
};

//routes changed to have a protected route before and after login
function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Protected Routes with Navbar */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <LayoutWithNavbar>
                <Home />
              </LayoutWithNavbar>
            </ProtectedRoute>
          }
        />
        <Route
          path="/swipe"
          element={
            <ProtectedRoute>
              <LayoutWithNavbar>
                <Swipe />
              </LayoutWithNavbar>
            </ProtectedRoute>
          }
        />
        <Route
          path="/scan"
          element={
            <ProtectedRoute>
              <LayoutWithNavbar>
                <Scan />
              </LayoutWithNavbar>
            </ProtectedRoute>
          }
        />
        <Route
          path="/pantry"
          element={
            <ProtectedRoute>
              <LayoutWithNavbar>
                <Pantry />
              </LayoutWithNavbar>
            </ProtectedRoute>
          }
        />
        <Route
          path="/likes"
          element={
            <ProtectedRoute>
              <LayoutWithNavbar>
                <Likes />
              </LayoutWithNavbar>
            </ProtectedRoute>
          }
        />
        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <LayoutWithNavbar>
                <Account />
              </LayoutWithNavbar>
            </ProtectedRoute>
          }
        />

        {/* Catch all other routes and redirect homepage */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App