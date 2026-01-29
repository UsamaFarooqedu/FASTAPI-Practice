import { useState, useEffect } from 'react';
import ItemCard from './ItemCard';
import ItemForm from './ItemForm';
import Alert from './Alert';
import { itemsAPI } from '../api';
import './ItemsList.css';

function ItemsList() {
  const [items, setItems] = useState([]);
  const [alert, setAlert] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      setLoading(true);
      const response = await itemsAPI.getAll();
      setItems(response.data);
    } catch (error) {
      showAlert('Error loading items. Make sure the server is running.', 'error');
      console.error('Error loading items:', error);
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (message, type) => {
    setAlert({ message, type });
  };

  const handleAddItem = async (formData) => {
    try {
      await itemsAPI.create(formData);
      showAlert(`✅ Item "${formData.name}" added successfully!`, 'success');
      loadItems();
    } catch (error) {
      showAlert('Error adding item. Please try again.', 'error');
      console.error('Error adding item:', error);
    }
  };

  const handleEditClick = (item) => {
    setEditingItem(item);
    setIsEditing(true);
  };

  const handleEditItem = async (formData) => {
    try {
      const updateData = {};
      if (formData.name) updateData.name = formData.name;
      if (formData.price) updateData.price = formData.price;
      if (formData.quantity !== undefined) updateData.quantity = formData.quantity;

      await itemsAPI.update(editingItem.id, updateData);
      showAlert('✅ Item updated successfully!', 'success');
      setIsEditing(false);
      setEditingItem(null);
      loadItems();
    } catch (error) {
      showAlert('Error updating item. Please try again.', 'error');
      console.error('Error updating item:', error);
    }
  };

  const handleDeleteItem = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      await itemsAPI.delete(id);
      showAlert('✅ Item deleted successfully!', 'success');
      loadItems();
    } catch (error) {
      showAlert('Error deleting item. Please try again.', 'error');
      console.error('Error deleting item:', error);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingItem(null);
  };

  return (
    <div className="items-list-container">
      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={() => setAlert(null)}
        />
      )}

      <div className="main-content">
        <div className="form-section">
          <h2>{isEditing ? 'Edit Item' : 'Add New Item'}</h2>
          <ItemForm
            onSubmit={isEditing ? handleEditItem : handleAddItem}
            initialItem={editingItem}
            isEditing={isEditing}
          />
          {isEditing && (
            <button
              className="btn-cancel-edit"
              onClick={handleCancelEdit}
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="items-section">
          <h2>Items List</h2>
          {loading ? (
            <div className="loading">Loading items...</div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <p>📭 No items yet. Create one to get started!</p>
            </div>
          ) : (
            <div className="items-container">
              {items.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteItem}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ItemsList;
