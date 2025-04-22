import { Route, Routes, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SplashScreen from "../pages/animations/SplashScreen/SplashScreen.jsx";
import Navbar from "../components/Navbar/Navbar.jsx";
import Swipe from "../pages/Swipe/swipe.jsx";
import Scan from "../pages/Scan/scan.jsx";
import Pantry from "../pages/Pantry/pantry.jsx";
import Likes from "../pages/features/Likes/likes.jsx";
import Account from "../pages/Account/account.jsx";
import Login from "../pages/Login/login.jsx";
import SignUp from "../pages/SignUp/signup.jsx";
import NormalizeTest from "../pages/NormalizeTest.jsx"; // ✅ Import the new component
import ProtectedRoute from "../layouts/ProtectedRoute";

function Main() {
  const location = useLocation();
  const hideNavbar =
    location.pathname === "/login" || location.pathname === "/signup";

  useEffect(() => {
    // This will trigger a re-render when the location changes
  }, [location]);

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route index element={<Navigate to="/login" />} />
        <Route
          path="/swipe"
          element={
            <ProtectedRoute>
              <Swipe />
            </ProtectedRoute>
          }
        />
        <Route
          path="/scan"
          element={
            <ProtectedRoute>
              <Scan />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pantry"
          element={
            <ProtectedRoute>
              <Pantry />
            </ProtectedRoute>
          }
        />
        <Route
          path="/likes"
          element={
            <ProtectedRoute>
              <Likes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <Account />
            </ProtectedRoute>
          }
        />
        <Route path="/normalize-test" element={<NormalizeTest />} />{" "}
        {/* ✅ Added route */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </>
  );
}

export default Main;
