import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Swipe from "./pages/swipe.jsx";
import Scan from "./pages/scan.jsx";
import Pantry from "./pages/pantry.jsx";
import Likes from "./pages/likes.jsx";
import Account from "./pages/Account/account.jsx";
import Home from "./pages/home.jsx";
import Login from "./pages/login.jsx";
import SignUp from "./pages/signup.jsx";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/swipe" element={<Swipe />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/pantry" element={<Pantry />} />
        <Route path="/likes" element={<Likes />} />
        <Route path="/account" element={<Account />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />Remove-Item -Recurse -Force node_modules, package-lock.json
      </Routes>
    </Router>
  );
}

export default App;
