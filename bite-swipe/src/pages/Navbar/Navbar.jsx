import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaSearch,
} from "react-icons/fa"; // Import icons
import "./Navbar.css";

// Test Commit
export default function Navbar() {
  return (
    <nav className="nav">
      {/* 
      <NavLink to="/" className="site-title">
        Site Name
      </NavLink>
      */}
      <ul>
        <li>
          <NavLink to="/Pantry">
            <FaSearch /> {/* Swipe Icon */}
          </NavLink>
        </li>
        <li>
          <NavLink to="/scan">
            <FaShoppingCart /> {/* Scan Icon */}
          </NavLink>
        </li>
        <li>
          <NavLink to="/swipe">
            <FaHome /> {/* Pantry Icon */}
          </NavLink>
        </li>
        <li>
          <NavLink to="/account">
            <FaUser /> {/* Account Icon */}
          </NavLink>
        </li>
        <li>
          <NavLink to="/likes">
            <FaHeart /> {/* Likes Icon */}
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
