from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def index():
    return {'value': 'Home page'}

@app.get("/about")
def about():
    return {'value': 'About page'}