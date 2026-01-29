from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins="http://localhost:3000/",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


items_db = []
next_id = 1

# Pydantic model
class Item(BaseModel):
    name: str
    price: float
    quantity: int = 0

class ItemUpdate(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = None
    quantity: Optional[int] = None

# CREATE
@app.post("/items/{id}")
def create_item(item: Item, id):
    global next_id
    item_dict = item.dict()
    item_dict["id"] = next_id
    items_db.append(item_dict)
    next_id += 1
    return item_dict

# READ ALL
@app.get("/")
def read_all_items():
    return items_db

@app.get("/items/")
def read_all_items():
    return items_db

# READ ONE
@app.get("/items/{item_id}")
def read_item(item_id: int):
    for item in items_db:
        if item["id"] == item_id:
            return item
    raise HTTPException(status_code=404, detail="Item not found")

# UPDATE
@app.put("/items/{item_id}")
def update_item(item_id: int, item_update: ItemUpdate):
    for item in items_db:
        if item["id"] == item_id:
            update_data = item_update.dict(exclude_unset=True)
            for key, value in update_data.items():
                item[key] = value
            return item
    raise HTTPException(status_code=404, detail="Item not found")

# DELETE
@app.delete("/items/{item_id}")
def delete_item(item_id: int):
    for i, item in enumerate(items_db):
        if item["id"] == item_id:
            deleted_item = items_db.pop(i)
            return {"message": "Item deleted", "item": deleted_item}
    raise HTTPException(status_code=404, detail="Item not found")

# Test data
@app.on_event("startup")
def startup_event():
    items_db.extend([
        {"id": 1, "name": "Laptop", "price": 999.99, "quantity": 10},
        {"id": 2, "name": "Phone", "price": 699.99, "quantity": 25}
    ])
    global next_id
    next_id = 3

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)