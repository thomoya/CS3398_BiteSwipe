import React, { useState } from 'react';
import './pantry.css';


export default function Pantry() {
 const [items, setItems] = useState([]);
 const [newItem, setNewItem] = useState('');
 const [expandedItemId, setExpandedItemId] = useState(null);


 const handleSubmit = (e) => {
   e.preventDefault();
   if (newItem.trim()) {
     setItems([...items, { id: Date.now(), name: newItem.trim() }]);
     setNewItem('');
   }
 };


 const handleDelete = (id) => {
   setItems(items.filter(item => item.id !== id));
   setExpandedItemId(null);
 };


 const toggleExpand = (id) => {
   setExpandedItemId(expandedItemId === id ? null : id);
 };


 return (
   <div className="pantry-page">
   <div className="pantry-content">
     <h1 className="pantry-title">My Pantry</h1>
    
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
             onClick={() => toggleExpand(item.id)}
           >
             <span className="item-name">{item.name}</span>
           </div>
          
           <div className={`item-details ${expandedItemId === item.id ? 'expanded' : ''}`}>
             <div className="item-actions">
               <button
                 className="delete-btn"
                 onClick={(e) => {
                   e.stopPropagation();
                   handleDelete(item.id);
                 }}
               >
                 Delete
               </button>
             </div>
           </div>
         </div>
       ))}
     </div>
   </div>
 </div>


 );
}


