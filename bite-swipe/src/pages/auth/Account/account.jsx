import { useState, useEffect } from "react";
import { LogOut, ArrowDownToLine, Settings, Save, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useRecipes } from "../../../context/RecipeContext";
import { userService } from "../../../services/userService";
import { auth } from "../../../utils/firebase";
import "./account.css";

export default function Account() {
  const [userProfile, setUserProfile] = useState({
    displayName: "",
    email: "",
    photoURL: "/batman.jpg" // Default image
  });
  const [isEditingName, setIsEditingName] = useState(false);
  const [editName, setEditName] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [editForm, setEditForm] = useState({
    email: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { likedRecipes } = useRecipes();

  // Check if user is signed in with Google
  const isGoogleUser = currentUser?.providerData[0]?.providerId === 'google.com';

  useEffect(() => {
    const loadUserProfile = async () => {
      if (currentUser) {
        try {
          const profile = await userService.getUserProfile();
          setUserProfile({
            displayName: currentUser.displayName || "User",
            email: currentUser.email,
            photoURL: profile.photoURL || "/batman.jpg"
          });
          setEditName(currentUser.displayName || "User");
        } catch (error) {
          console.error("Error loading user profile:", error);
          setUserProfile({
            displayName: currentUser.displayName || "User",
            email: currentUser.email,
            photoURL: "/batman.jpg"
          });
        }
      }
    };

    loadUserProfile();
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

  const handleNameChange = (e) => {
    setEditName(e.target.value);
  };

  const handleNameSubmit = async () => {
    try {
      await userService.updateUserProfile({
        displayName: editName
      });
      setUserProfile(prev => ({ ...prev, displayName: editName }));
      setIsEditingName(false);
      setSuccess("Name updated successfully");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      console.error("Error updating name:", err);
      setError("Failed to update name");
      setTimeout(() => setError(""), 3000);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      // Update email if changed
      if (editForm.email !== userProfile.email) {
        await userService.updateUserEmail(editForm.email);
      }

      // Update password if provided
      if (editForm.newPassword) {
        if (editForm.newPassword !== editForm.confirmPassword) {
          throw new Error("New passwords do not match");
        }
        await userService.updateUserPassword(editForm.newPassword);
      }

      setSuccess("Profile updated successfully");
      setShowSettings(false);
      // Reset form
      setEditForm({
        email: "",
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
    } catch (err) {
      console.error("Error updating profile:", err);
      setError(err.message || "Failed to update profile");
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) {
      console.log('No file selected');
      return;
    }

    console.log('File selected:', file.name, file.type, file.size);

    // Check file type
    if (!file.type.startsWith('image/')) {
      console.log('Invalid file type:', file.type);
      setError('Please upload an image file');
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      console.log('File too large:', file.size);
      setError('Image size should be less than 5MB');
      return;
    }

    try {
      setIsUploading(true);
      setError('');
      console.log('Starting upload...');
      const photoURL = await userService.uploadProfilePicture(file);
      console.log('Upload successful, new URL:', photoURL);
      
      // Update the user profile in state with the new photo URL
      setUserProfile(prev => ({ ...prev, photoURL }));
      
      setSuccess('Profile picture updated successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error uploading image:', err);
      console.error('Error details:', err.message);
      setError(`Failed to upload profile picture: ${err.message}`);
      setTimeout(() => setError(''), 3000);
    } finally {
      setIsUploading(false);
      // Reset the file input
      e.target.value = '';
    }
  };

  const handleDeleteProfilePicture = async () => {
    try {
      await userService.deleteProfilePicture();
      setUserProfile(prev => ({ ...prev, photoURL: "/batman.jpg" }));
      setSuccess('Profile picture removed successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error removing profile picture:', err);
      setError('Failed to remove profile picture');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      try {
        await userService.deleteAccount();
        navigate('/login');
      } catch (err) {
        console.error('Error deleting account:', err);
        setError('Failed to delete account');
        setTimeout(() => setError(''), 3000);
      }
    }
  };

  return (
    <div className="account-container">
      {/* Profile Section */}
      <div className="profile-container">
        <div className="profile-image-container">
          <img
            src={userProfile.photoURL}
            className="profile-image"
            alt="Profile"
          />
        </div>
        {!isGoogleUser && (
          <div className="profile-actions">
            <button 
              className="change-photo-button"
              onClick={() => document.getElementById('profile-picture-input').click()}
            >
              <Settings size={16} /> Change Profile Picture
            </button>
            {userProfile.photoURL !== "/batman.jpg" && (
              <button 
                className="delete-photo-button"
                onClick={handleDeleteProfilePicture}
              >
                <X size={16} /> Remove Profile Picture
              </button>
            )}
            <input
              type="file"
              id="profile-picture-input"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-content">
          {isEditingName ? (
            <div className="name-edit-container">
              <input
                type="text"
                value={editName}
                onChange={handleNameChange}
                className="name-input"
              />
              <div className="name-edit-actions">
                <button onClick={handleNameSubmit} className="save-name-button">
                  <Save size={16} />
                </button>
                <button onClick={() => setIsEditingName(false)} className="cancel-name-button">
                  <X size={16} />
                </button>
              </div>
            </div>
          ) : (
            <div className="name-display-container">
              <h2>{userProfile.displayName}</h2>
              <button 
                onClick={() => setIsEditingName(true)}
                className="edit-name-button"
              >
                <Settings size={16} />
              </button>
            </div>
          )}
          <p>{userProfile.email}</p>
          {isGoogleUser ? (
            <p className="google-account-notice">
              This is a Google account. To change email or password, please visit your Google Account settings.
            </p>
          ) : (
            <button onClick={() => setShowSettings(true)} className="settings-button">
              <Settings size={16} /> Change Email/Password
            </button>
          )}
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

      {/* Settings Popup */}
      {showSettings && (
        <div className="settings-popup-overlay">
          <div className="settings-popup">
            <h2>Change Email/Password</h2>
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="New Email"
                  value={editForm.email}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <input
                  type="password"
                  name="currentPassword"
                  placeholder="Current Password"
                  value={editForm.currentPassword}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <input
                  type="password"
                  name="newPassword"
                  placeholder="New Password"
                  value={editForm.newPassword}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm New Password"
                  value={editForm.confirmPassword}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
              <div className="popup-actions">
                <button type="submit" className="save-button">
                  Save Changes
                </button>
                <button type="button" onClick={() => setShowSettings(false)} className="cancel-button">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Delete Account button at the bottom */}
      <div className="danger-zone">
        <button 
          className="delete-account-button"
          onClick={handleDeleteAccount}
        >
          Delete Account
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
    </div>
  );
}