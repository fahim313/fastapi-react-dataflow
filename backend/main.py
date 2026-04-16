from fastapi import FastAPI
from typing import Optional 
from enum import Enum
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
class Order_by(str, Enum):
    asc = "asc"
    desc = "desc"

class User(BaseModel):
    name: str
    age: int
    
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True
)

dummy_todo=[
    {"id":1, 
     "title":"Learn FastAPI",
     "description":"Learn how to use FastAPI",
     "completed":False},
    
    {"id":2, 
     "title":"Learn React",
     "description":"Learn how to use React",
     "completed":False},
    
    {"id":3, 
     "title":"Learn Tailwind CSS",
     "description":"Learn how to use Tailwind CSS",
     "completed":True},
]

@app.get("/")
def root():
    return dummy_todo

@app.get("/about")
async def about():
    return {"message":"This is about page"}
@app.get("/items/all")
async def read_all_items(order:Order_by=None):
    return {"items":["item1", "item2", "item3" ], "order": order}

@app.get("/items/{item_id}")
async def read_item(item_id: int):
    return {"item": f"The ID of the item is {item_id}"}

@app.post("/user")
def create_user(user: User):
    return {
        "message": "User received",
        "data": user
    }