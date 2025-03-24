import { useState, useEffect } from "react";
import { LogOut, ArrowDownToLine } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useRecipes } from "../../context/RecipeContext";
import { auth } from "../../firebase";
import "./account.css";

export default function Account() {
  const [userProfile, setUserProfile] = useState({
    displayName: "",
    email: "",
    photoURL: "/batman.jpg" // Default image
  });

  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { likedRecipes } = useRecipes();

  useEffect(() => {
    if (currentUser) {
      setUserProfile({
        displayName: currentUser.displayName || "User",
        email: currentUser.email,
        photoURL: currentUser.photoURL || "/batman.jpg"
      });
    }
  }, [currentUser]);

  const handleSignOut = async () => {
    try {
      await auth.signOut();
      navigate("/login");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const handleViewSavedMeals = () => {
    navigate("/likes");
  };

  return (
    <div className="account-container">
      {/* Profile Section */}
      <div className="profile-container">
        <img
          src={userProfile.photoURL}
          className="profile-image"
          alt="Profile"
        />
      </div>

      <div className="card">
        <div className="card-content">
          <h2>{userProfile.displayName}</h2>
          <p>{userProfile.email}</p>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="card">
        <div className="settings-section">
          <div className="setting-item">
            <span>
              <ArrowDownToLine /> Saved Meals ({likedRecipes.length})
            </span>
            <button onClick={handleViewSavedMeals}>View</button>
          </div>
        </div>
      </div>

      {/* Logout Button */}
      <button className="logout-button" onClick={handleSignOut}>
        <LogOut /> Logout
      </button>
    </div>
  );
}