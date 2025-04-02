import { auth, db } from '../utils/firebase';
import {
  doc,
  updateDoc,
  getDoc,
  setDoc,
  serverTimestamp,
  deleteDoc
} from 'firebase/firestore';
import {
  updateProfile,
  updateEmail,
  updatePassword
} from 'firebase/auth';

export const userService = {
  async uploadProfilePicture(file) {
    if (!auth.currentUser) {
      console.error('No user logged in');
      throw new Error("No user logged in");
    }

    try {
      const userId = auth.currentUser.uid;
      console.log('Processing image for user:', userId);
      
      // Convert image to base64
      const reader = new FileReader();
      const base64Promise = new Promise((resolve, reject) => {
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
      });
      reader.readAsDataURL(file);
      
      const base64Image = await base64Promise;
      console.log('Image converted to base64');
      
      // Update the user's profile with a default image URL
      console.log('Updating user profile...');
      await updateProfile(auth.currentUser, {
        photoURL: "/batman.jpg" // Use default image for Auth profile
      });
      console.log('User profile updated');

      // Update Firestore document with the base64 image
      console.log('Updating Firestore document...');
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        photoURL: base64Image,
        updatedAt: serverTimestamp()
      });
      console.log('Firestore document updated');

      return base64Image;
    } catch (error) {
      console.error("Error in uploadProfilePicture:", error);
      console.error("Error code:", error.code);
      console.error("Error message:", error.message);
      throw error;
    }
  },

  async updateUserProfile(updates) {
    if (!auth.currentUser) {
      throw new Error("No user logged in");
    }

    try {
      // Update Firebase Auth profile
      await updateProfile(auth.currentUser, updates);

      // Update Firestore document
      const userRef = doc(db, 'users', auth.currentUser.uid);
      const userDoc = await getDoc(userRef);

      if (userDoc.exists()) {
        await updateDoc(userRef, {
          ...updates,
          updatedAt: serverTimestamp()
        });
      } else {
        await setDoc(userRef, {
          ...updates,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }

      return true;
    } catch (error) {
      console.error("Error updating user profile:", error);
      throw error;
    }
  },

  async updateUserEmail(newEmail) {
    if (!auth.currentUser) {
      throw new Error("No user logged in");
    }

    try {
      await updateEmail(auth.currentUser, newEmail);
      return true;
    } catch (error) {
      console.error("Error updating email:", error);
      throw error;
    }
  },

  async updateUserPassword(newPassword) {
    if (!auth.currentUser) {
      throw new Error("No user logged in");
    }

    try {
      await updatePassword(auth.currentUser, newPassword);
      return true;
    } catch (error) {
      console.error("Error updating password:", error);
      throw error;
    }
  },

  async getUserProfile() {
    if (!auth.currentUser) {
      throw new Error("No user logged in");
    }

    try {
      const userRef = doc(db, 'users', auth.currentUser.uid);
      const userDoc = await getDoc(userRef);

      if (userDoc.exists()) {
        return userDoc.data();
      } else {
        // Create initial user document if it doesn't exist
        const initialData = {
          displayName: auth.currentUser.displayName,
          email: auth.currentUser.email,
          photoURL: auth.currentUser.photoURL || "/batman.jpg",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        };
        await setDoc(userRef, initialData);
        return initialData;
      }
    } catch (error) {
      console.error("Error getting user profile:", error);
      throw error;
    }
  },

  async deleteProfilePicture() {
    if (!auth.currentUser) {
      throw new Error("No user logged in");
    }

    try {
      const userId = auth.currentUser.uid;
      
      // Update the user's profile with default image
      await updateProfile(auth.currentUser, {
        photoURL: "/batman.jpg"
      });

      // Update Firestore document with default image
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        photoURL: "/batman.jpg",
        updatedAt: serverTimestamp()
      });

      return true;
    } catch (error) {
      console.error("Error deleting profile picture:", error);
      throw error;
    }
  },

  async deleteAccount() {
    if (!auth.currentUser) {
      throw new Error("No user logged in");
    }

    try {
      const userId = auth.currentUser.uid;
      
      // Delete user document from Firestore
      const userRef = doc(db, 'users', userId);
      await deleteDoc(userRef);

      // Delete user preferences
      const preferencesRef = doc(db, 'userPreferences', userId);
      await deleteDoc(preferencesRef);

      // Delete pantry items
      const pantryRef = doc(db, 'pantry', userId);
      await deleteDoc(pantryRef);

      // Delete the user account
      await auth.currentUser.delete();

      return true;
    } catch (error) {
      console.error("Error deleting account:", error);
      throw error;
    }
  }
}; 