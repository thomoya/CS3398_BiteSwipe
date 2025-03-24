import { db } from '../firebase';
import {
  doc,
  setDoc,
  deleteDoc,
  collection,
  query,
  getDocs,
  updateDoc,
  serverTimestamp,
  where,
  orderBy
} from 'firebase/firestore';

export const pantryService = {
  async addItem(userId, item) {
    try {
      const itemRef = doc(db, 'pantry', userId, 'items', item.id);
      await setDoc(itemRef, {
        ...item,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        category: item.category || 'Other',
        expirationDate: item.expirationDate || null,
        lowStockThreshold: item.lowStockThreshold || 1
      });
    } catch (error) {
      console.error('Error adding pantry item:', error);
      throw error;
    }
  },

  async updateItem(userId, itemId, updates) {
    try {
      const itemRef = doc(db, 'pantry', userId, 'items', itemId);
      await updateDoc(itemRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error updating pantry item:', error);
      throw error;
    }
  },

  async deleteItem(userId, itemId) {
    try {
      const itemRef = doc(db, 'pantry', userId, 'items', itemId);
      await deleteDoc(itemRef);
    } catch (error) {
      console.error('Error deleting pantry item:', error);
      throw error;
    }
  },

  async getItems(userId, options = {}) {
    try {
      let itemsQuery = collection(db, 'pantry', userId, 'items');
      
      // Apply filters if provided
      if (options.category) {
        itemsQuery = query(itemsQuery, where('category', '==', options.category));
      }
      
      // Apply sorting
      if (options.sortBy) {
        itemsQuery = query(itemsQuery, orderBy(options.sortBy, options.sortOrder || 'asc'));
      }

      const snapshot = await getDocs(itemsQuery);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Error getting pantry items:', error);
      throw error;
    }
  },

  async getLowStockItems(userId) {
    try {
      const items = await this.getItems(userId);
      return items.filter(item => item.quantity <= item.lowStockThreshold);
    } catch (error) {
      console.error('Error getting low stock items:', error);
      throw error;
    }
  },

  async getExpiringItems(userId) {
    try {
      const items = await this.getItems(userId);
      const now = new Date();
      return items.filter(item => {
        if (!item.expirationDate) return false;
        const expirationDate = new Date(item.expirationDate);
        const daysUntilExpiration = Math.ceil((expirationDate - now) / (1000 * 60 * 60 * 24));
        return daysUntilExpiration <= 7 && daysUntilExpiration >= 0;
      });
    } catch (error) {
      console.error('Error getting expiring items:', error);
      throw error;
    }
  }
}; 