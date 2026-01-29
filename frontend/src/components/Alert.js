import './Alert.css';
import React from 'react';

function Alert({ message, type, onClose }) {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return <div className={`alert alert-${type}`}>{message}</div>;
}

export default Alert;
