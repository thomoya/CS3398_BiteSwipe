import { db } from '../firebase';
import {
  doc,
  setDoc,
  deleteDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp
} from 'firebase/firestore';

export const userPreferencesService = {
  async addLike(userId, recipe) {
    try {
      const likeRef = doc(db, 'userPreferences', userId, 'likes', recipe.idMeal);
      await setDoc(likeRef, {
        recipeName: recipe.strMeal,
        timestamp: serverTimestamp(),
        recipeData: {
          ...recipe,
          savedAt: serverTimestamp()
        }
      });
    } catch (error) {
      console.error('Error adding like:', error);
      throw error;
    }
  },

  async addDislike(userId, recipe) {
    try {
      const dislikeRef = doc(db, 'userPreferences', userId, 'dislikes', recipe.idMeal);
      await setDoc(dislikeRef, {
        recipeName: recipe.strMeal,
        timestamp: serverTimestamp(),
        recipeData: {
          ...recipe,
          savedAt: serverTimestamp()
        }
      });
    } catch (error) {
      console.error('Error adding dislike:', error);
      throw error;
    }
  },

  async removeLike(userId, recipeId) {
    try {
      const likeRef = doc(db, 'userPreferences', userId, 'likes', recipeId);
      await deleteDoc(likeRef);
    } catch (error) {
      console.error('Error removing like:', error);
      throw error;
    }
  },

  async removeDislike(userId, recipeId) {
    try {
      const dislikeRef = doc(db, 'userPreferences', userId, 'dislikes', recipeId);
      await deleteDoc(dislikeRef);
    } catch (error) {
      console.error('Error removing dislike:', error);
      throw error;
    }
  },

  async getUserLikes(userId) {
    try {
      const likesRef = collection(db, 'userPreferences', userId, 'likes');
      const snapshot = await getDocs(likesRef);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Error getting user likes:', error);
      throw error;
    }
  },

  async getUserDislikes(userId) {
    try {
      const dislikesRef = collection(db, 'userPreferences', userId, 'dislikes');
      const snapshot = await getDocs(dislikesRef);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Error getting user dislikes:', error);
      throw error;
    }
  }
}; 