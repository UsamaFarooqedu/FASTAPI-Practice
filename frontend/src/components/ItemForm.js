import { useState, useEffect } from 'react';
import './ItemForm.css';

function ItemForm({ onSubmit, initialItem, isEditing }) {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    quantity: 0,
  });

  useEffect(() => {
    if (initialItem && isEditing) {
      setFormData({
        name: initialItem.name || '',
        price: initialItem.price || '',
        quantity: initialItem.quantity || 0,
      });
    }
  }, [initialItem, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || '' : 
              name === 'quantity' ? parseInt(value) || 0 : 
              value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (!isEditing) {
      setFormData({ name: '', price: '', quantity: 0 });
    }
  };

  const handleReset = () => {
    setFormData({ name: '', price: '', quantity: 0 });
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Item Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="e.g., Laptop"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="price">Price ($) *</label>
        <input
          type="number"
          id="price"
          name="price"
          placeholder="e.g., 999.99"
          step="0.01"
          min="0"
          value={formData.price}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="quantity">Quantity</label>
        <input
          type="number"
          id="quantity"
          name="quantity"
          placeholder="e.g., 10"
          min="0"
          value={formData.quantity}
          onChange={handleChange}
        />
      </div>

      <div className="button-group">
        <button type="submit" className="btn-primary">
          {isEditing ? 'Save Changes' : 'Add Item'}
        </button>
        <button type="button" className="btn-reset" onClick={handleReset}>
          {isEditing ? 'Cancel' : 'Clear'}
        </button>
      </div>
    </form>
  );
}

export default ItemForm;
