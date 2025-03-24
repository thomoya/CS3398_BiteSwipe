import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./pages/Navbar/Navbar.jsx";
import Swipe from "./pages/Swipe/swipe.jsx";
import Scan from "./pages/Scan/scan.jsx";
import Pantry from "./pages/Pantry/pantry.jsx";
import Likes from "./pages/Likes/likes.jsx";
import Account from "./pages/Account/account.jsx";
import Manage from "./pages/Account/manage.jsx";
import Edit from "./pages/Account/edit.jsx";
import Unliked from "./pages/Account/unliked.jsx"
import Home from "./pages/Home/home.jsx";
import Login from "./pages/Login/login.jsx";
import SignUp from "./pages/SignUp/signup.jsx";
import { RecipeProvider } from "./context/RecipeContext.jsx";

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
        <Route path="/" element={<Login />} />
        <Route path="/swipe" element={<Swipe />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/pantry" element={<Pantry />} />
        <Route path="/likes" element={<Likes />} />
        <Route path="/account" element={<Account />} />
        <Route path="/manage" element={<Manage />} />
        <Route path="/edit" element={<Edit />} />
        <Route path="/unliked" element={<Unliked />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <RecipeProvider>
        <Main />
      </RecipeProvider>
    </Router>
  );
}

export default App;
