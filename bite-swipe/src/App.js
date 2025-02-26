import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./pages/Navbar/Navbar.jsx";
import Swipe from "./pages/Swipe/swipe.jsx";
import Scan from "./pages/Scan/scan.jsx";
import Pantry from "./pages/Pantry/pantry.jsx";
import Likes from "./pages/Likes/likes.jsx";
import Account from "./pages/Account/account.jsx";
import Home from "./pages/Home/home.jsx";
import Login from "./pages/Login/login.jsx";
import SignUp from "./pages/SignUp/signup.jsx";
import { RecipeProvider } from "./context/RecipeContext.jsx";

function App() {
  return (
    <Router>
      <RecipeProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/swipe" element={<Swipe />} />
          <Route path="/scan" element={<Scan />} />
          <Route path="/pantry" element={<Pantry />} />
          <Route path="/likes" element={<Likes />} />
          <Route path="/account" element={<Account />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </RecipeProvider>
    </Router>
  );
}

export default App;
