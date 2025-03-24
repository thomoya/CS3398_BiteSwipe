import React, { useState } from "react";
import { LogOut, User, ArrowDownToLine, Shield, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./account.css";

const imageClasses = [
  "image-burger",
  "image-lemon",
  "image-pasta",
  "image-popcorn",
];

export default function Account() {
  const [darkMode, setDarkMode] = useState(false);
  const [profileImageClass, setProfileImageClass] = useState("image-batman");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleImageSelect = (imageClass) => {
    setProfileImageClass(imageClass);
    setIsModalOpen(false);
  };

  return (
    <div className="account-container">
      {/* Profile Section */}
      <div className={`profile-container ${profileImageClass}`} onClick={() => setIsModalOpen(true)}>
        <div className={`profile-image ${profileImageClass}`} />
      </div>

      <div className="card">
        <div className={`profile-image ${profileImageClass}`} />
        <div className="card-content">
          <h2>Bruce Wayne</h2>
          <p>iamnotbatman@gmail.com</p>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="card">
        <div className="settings-section">
          <div className="setting-item">
            <span><User /> Personal Information</span>
            <button onClick={() => navigate('/edit')}>Edit</button>
          </div>
          <div className="setting-item">
            <span><Shield /> Security Settings</span>
            <button onClick={() => navigate('/manage')}>Manage</button>
          </div>
          <div className="setting-item">
            <span><ArrowDownToLine /> Saved Meals</span>
            <button onClick={() => navigate('/unliked')}>View</button>
          </div>
        </div>
      </div>

      {/* Preferences/ Dark mode */}
      <div className="card">
        <div className="setting-item">
          <span><Settings /> Dark Mode</span>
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

 {/* Modal for Image Selection */}
 {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Select a Profile Picture</h3>
            <div className="image-options">
              {imageClasses.map((imageClass, index) => (
                <div
                  key={index}
                  className={`option-image ${imageClass}`}
                  onClick={() => handleImageSelect(imageClass)}
                />
              ))}
            </div>
            <button onClick={() => setIsModalOpen(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
