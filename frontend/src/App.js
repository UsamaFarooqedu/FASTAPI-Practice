import ItemsList from './components/ItemsList';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>📦 Inventory Manager</h1>
        <p>Manage your items efficiently with React & FastAPI</p>
      </header>
      <div className="app-container">
        <ItemsList />
      </div>
    </div>
  );
}

export default App;
