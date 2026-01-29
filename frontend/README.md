# Inventory Manager React Frontend

This is a React frontend for the FastAPI Inventory Manager backend.

## Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

## Running the Application

### Start the Backend (FastAPI)
```bash
# From the root FASTAPI directory
python main.py
```

The backend will run on `http://localhost:8000`

### Start the Frontend (React)
```bash
# From the frontend directory
npm start
```

The frontend will run on `http://localhost:3000`

## Features

- ✅ **Add Items** - Create new inventory items with name, price, and quantity
- ✅ **View Items** - Display all items in a beautiful card layout
- ✅ **Edit Items** - Update item details
- ✅ **Delete Items** - Remove items from inventory
- ✅ **Real-time Updates** - See changes immediately after any action
- ✅ **Responsive Design** - Works on mobile, tablet, and desktop
- ✅ **Beautiful UI** - Modern gradient design with smooth animations
- ✅ **Error Handling** - User-friendly error messages

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ItemCard.js
│   │   ├── ItemCard.css
│   │   ├── ItemForm.js
│   │   ├── ItemForm.css
│   │   ├── ItemsList.js
│   │   ├── ItemsList.css
│   │   ├── Alert.js
│   │   └── Alert.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   ├── index.css
│   └── api.js
├── package.json
└── README.md
```

## API Integration

The frontend connects to the FastAPI backend at `http://localhost:8000` using axios.

### Available API Endpoints

- `GET /items/` - Get all items
- `GET /items/{item_id}` - Get a specific item
- `POST /items/{id}` - Create a new item
- `PUT /items/{item_id}` - Update an item
- `DELETE /items/{item_id}` - Delete an item

## Environment Setup

Make sure your FastAPI backend has CORS enabled for `http://localhost:3000` to allow requests from the React frontend.
