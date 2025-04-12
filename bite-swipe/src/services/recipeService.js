import { db } from '../utils/firebase';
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

export const recipeService = {
  async addLikedRecipe(userId, recipe) {
    try {
      const likeRef = doc(db, 'userPreferences', userId, 'likes', recipe.idMeal);
      await setDoc(likeRef, {
        recipeId: recipe.idMeal,
        recipeName: recipe.strMeal,
        recipeImage: recipe.strMealThumb,
        category: recipe.strCategory,
        area: recipe.strArea,
        timestamp: serverTimestamp(),
        recipeData: recipe // Store the full recipe data
      });
    } catch (error) {
      console.error('Error adding liked recipe:', error);
      throw error;
    }
  },

  async addDislikedRecipe(userId, recipe) {
    try {
      const dislikeRef = doc(db, 'userPreferences', userId, 'dislikes', recipe.idMeal);
      await setDoc(dislikeRef, {
        recipeId: recipe.idMeal,
        recipeName: recipe.strMeal,
        recipeImage: recipe.strMealThumb,
        category: recipe.strCategory,
        area: recipe.strArea,
        timestamp: serverTimestamp(),
        recipeData: recipe // Store the full recipe data
      });
    } catch (error) {
      console.error('Error adding disliked recipe:', error);
      throw error;
    }
  },

  async removeLikedRecipe(userId, recipeId) {
    try {
      const likeRef = doc(db, 'userPreferences', userId, 'likes', recipeId);
      await deleteDoc(likeRef);
    } catch (error) {
      console.error('Error removing liked recipe:', error);
      throw error;
    }
  },

  async removeDislikedRecipe(userId, recipeId) {
    try {
      const dislikeRef = doc(db, 'userPreferences', userId, 'dislikes', recipeId);
      await deleteDoc(dislikeRef);
    } catch (error) {
      console.error('Error removing disliked recipe:', error);
      throw error;
    }
  },

  async getLikedRecipes(userId) {
    try {
      const likesRef = collection(db, 'userPreferences', userId, 'likes');
      const snapshot = await getDocs(likesRef);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Error getting liked recipes:', error);
      throw error;
    }
  },

  async getDislikedRecipes(userId) {
    try {
      const dislikesRef = collection(db, 'userPreferences', userId, 'dislikes');
      const snapshot = await getDocs(dislikesRef);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Error getting disliked recipes:', error);
      throw error;
    }
  },

  async isRecipeLiked(userId, recipeId) {
    try {
      const likeRef = doc(db, 'userPreferences', userId, 'likes', recipeId);
      const snapshot = await getDocs(likeRef);
      return !snapshot.empty;
    } catch (error) {
      console.error('Error checking if recipe is liked:', error);
      throw error;
    }
  },

  async addSuperBiteRecipe(userId, recipe) {
    try {
      const superBiteRef = doc(db, 'userPreferences', userId, 'superBites',  recipe.idMeal);
        await setDoc (superBiteRef, {
          recipeId: recipe.idMeal,
          recipeName: recipe.strMeal,
          recipeImage: recipe.strMealThumb,
          category: recipe.strCategory,
          area: recipe.strArea,
          timestamp: serverTimestamp(),
          recipeData: recipe, //stores the full recipe data
          isSuperBite: true // flag to easily identify super bit recipes
        });
      } catch (error) {
        console.error('Error adding super bite recipe', error);
        throw error;
      }
    },

    async removeSuperBiteRecipe(userId, recipeId) {
      try {
        const superBiteRef = doc(db, 'userPreferences', userId, 'superBites', recipeId);
        await deleteDoc(superBiteRef);
      } catch (error) {
        console.error('Error removing super bite recipe:', error);
        throw error;
      }
    },
    
    async getSuperBiteRecipes(userId) {
      try {
        const superBitesRef = collection(db, 'userPreferences', userId, 'superBites');
        const snapshot = await getDocs(superBitesRef);
        return snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
      } catch (error) {
        console.error('Error getting super bite recipes:', error);
        throw error;
      }
    },
    
    async isRecipeSuperBite(userId, recipeId) {
      try {
        const superBiteRef = doc(db, 'userPreferences', userId, 'superBites', recipeId);
        const snapshot = await getDocs(query(
          collection(db, 'userPreferences', userId, 'superBites'),
          where('recipeId', '==', recipeId)
        ));
        return !snapshot.empty;
      } catch (error) {
        console.error('Error checking if recipe is super bite:', error);
        throw error;
      }
  }
}; 