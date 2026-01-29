import './ItemCard.css';

function ItemCard({ item, onEdit, onDelete }) {
  return (
    <div className="item-card">
      <div className="item-id">ID: {item.id}</div>
      <div className="item-name">{item.name}</div>
      <div className="item-details">
        <div className="detail-item">
          <div className="detail-label">Price</div>
          <div className="detail-value">${item.price.toFixed(2)}</div>
        </div>
        <div className="detail-item">
          <div className="detail-label">Quantity</div>
          <div className="detail-value">{item.quantity}</div>
        </div>
      </div>
      <div className="item-actions">
        <button className="btn-edit" onClick={() => onEdit(item)}>
          Edit
        </button>
        <button className="btn-delete" onClick={() => onDelete(item.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ItemCard;
