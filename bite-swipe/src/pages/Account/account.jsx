import { useState } from "react";
import { LogOut, User, ArrowDownToLine, Shield, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./account.css";

export default function Account() {
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate(); // initialized for routing

  return (
    <div className="account-container">
      {/* Profile Section */}
      <div className="profile-container">
        <img
          src="/batman.jpg"
          className="profile-image"
          alt="Profile"
        />
      </div>

      <div className="card">
        <img src="/batman.png" alt="Profile" />
        <div className="card-content">
          <h2>Bruce Wayne</h2>
          <p>iamnotbatman@gmail.com</p>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="card">
        <div className="settings-section">
          <div className="setting-item">
            <span>
              <User /> Personal Information
            </span>
            <button onClick={() => navigate('/edit')}>Edit</button>
          </div>

          <div className="setting-item">
            <span>
              <Shield /> Security Settings
            </span>
            <button onClick={() => navigate('/manage')}>Manage</button>
          </div>

          <div className="setting-item">
            <span>
              <ArrowDownToLine /> Saved Meals
            </span>
            <button onClick={() => navigate('/unliked')}>View</button>
          </div>
        </div>
      </div>

      {/* Preferences/ Dark mode */}
      <div className="card">
        <div className="setting-item">
          <span>
            <Settings /> Dark Mode
          </span>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            className="toggle"
          />
        </div>
      </div>

      {/* Logout Button */}
      <button className="logout-button">
        <LogOut /> Logout
      </button>
    </div>
  );
}