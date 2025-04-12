import React, { useState, useEffect } from 'react';
import { useAuth } from "../../../context/AuthContext";
import { auth, db } from "../../../utils/firebase";
import { collection, addDoc, deleteDoc, doc, updateDoc, getDocs, query, where } from 'firebase/firestore';
import './pantry.css';

export default function Pantry() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState('');
  const [expandedItemId, setExpandedItemId] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [nutrition, setNutrition] = useState(null); //Declared Nutrition Facts Constants
  const [modalOpen, setModalOpen] = useState(false); // Controls modal visibility
  const { currentUser } = useAuth();

  useEffect(() => {
    if (currentUser) {
      loadItems();
    }
  }, [currentUser]);

  const loadItems = async () => {
    try {
      const itemsRef = collection(db, 'pantry', currentUser.uid, 'items');
      const querySnapshot = await getDocs(itemsRef);
      const itemsList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setItems(itemsList);
    } catch (err) {
      console.error('Error loading items:', err);
      setError('Failed to load items');
    }
  };

  //Add API for Nutrition Data
  const fetchNutritionData = async (foodName) => {
    try {
      const response = await fetch(`https://api.api-ninjas.com/v1/nutrition?query=${foodName}`, {
        headers: { 'X-Api-Key': process.env.REACT_APP_NUTRITION_API_KEY }
      });
      const data = await response.json();
      setNutrition(data);
      setModalOpen(true); // Open modal when data is fetched
    } catch (err) {
      console.error('Error fetching nutrition data:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;

    try {
      const itemsRef = collection(db, 'pantry', currentUser.uid, 'items');
      const docRef = await addDoc(itemsRef, {
        name: newItem.trim(),
        createdAt: new Date()
      });
      
      setItems([...items, { id: docRef.id, name: newItem.trim() }]);
      setNewItem('');
      setSuccess('Item added successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error adding item:', err);
      setError('Failed to add item');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleDelete = async (id) => {
    try {
      const itemRef = doc(db, 'pantry', currentUser.uid, 'items', id);
      await deleteDoc(itemRef);
      setItems(items.filter(item => item.id !== id));
      setExpandedItemId(null);
      setEditingItem(null);
      setSuccess('Item deleted successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error deleting item:', err);
      setError('Failed to delete item');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleUpdate = async (id) => {
    try {
      const itemRef = doc(db, 'pantry', currentUser.uid, 'items', id);
      await updateDoc(itemRef, {
        name: editingItem.name,
        updatedAt: new Date()
      });
      
      setItems(items.map(item => 
        item.id === id ? { ...item, name: editingItem.name } : item
      ));
      setEditingItem(null);
      setSuccess('Item updated successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error updating item:', err);
      setError('Failed to update item');
      setTimeout(() => setError(''), 3000);
    }
  };

  const startEditing = (item) => {
    setEditingItem(item);
  };

  /*
  const toggleExpand = (id) => {
    setExpandedItemId(expandedItemId === id ? null : id);
  };*/
  //Replaced
  const toggleExpand = async (id, name) => {
    if (expandedItemId === id) {
      setExpandedItemId(null);
    } else {
      setExpandedItemId(id);
      await fetchNutritionData(name);
    }
  };

  return (
    <div className="pantry-page">
      <div className="pantry-content">
        <h1 className="pantry-title">My Pantry</h1>
  
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
  
        <div className="add-item-section">
          <form className="add-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter ingredient name"
              className="item-input"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
            />
            <button type="submit" className="add-button">
              Add Item
            </button>
          </form>
        </div>
  
        <div className="pantry-list">
          {items.map((item) => (
            <div key={item.id} className="pantry-item">
              <div
                className="item-header"
                onClick={() => toggleExpand(item.id, item.name)}
              >
                <span className="item-name">
                  {editingItem?.id === item.id ? (
                    <input
                      type="text"
                      value={editingItem.name}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, name: e.target.value })
                      }
                      className="edit-input"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    item.name
                  )}
                </span>
              </div>
  
              <div className={`item-details ${expandedItemId === item.id ? 'expanded' : ''}`}>
                <div className="item-actions">
                  {editingItem?.id === item.id ? (
                    <>
                      <button
                        className="save-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUpdate(item.id);
                        }}
                      >
                        Save
                      </button>
                      <button
                        className="cancel-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingItem(null);
                        }}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="edit-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          startEditing(item);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className="delete-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(item.id);
                        }}
                      >
                        Delete
                      </button>
                      <button
                        className="nutrition-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          fetchNutritionData(item.name);
                        }}
                      >
                        Nutrition Facts
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
  
        {modalOpen && nutrition && nutrition.length > 0 && (
          <div
            className="modal-overlay"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <h2>Nutrition Facts</h2>
              <ul>
              {Object.entries(nutrition[0])
              .filter(([key]) => !['calories', 'serving_size_g', 'protein_g'].includes(key))
              .map(([key, value]) => (
           <li key={key}>
           <strong>{key}:</strong> {value}
        </li>
        ))}
              </ul>
              <button onClick={() => setModalOpen(false)}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


