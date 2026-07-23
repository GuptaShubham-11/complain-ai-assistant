from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware  

from app.routers import complaints
from app.routers import assistant

from app.database import engine
from app.models import Base

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Complaint Management API",
    version="1.0.0"
)

origins = [
    "http://localhost:5173",      
    "http://127.0.0.1:5173",
]

# 3. Add CORS Middleware to the app
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,           
    allow_credentials=True,          
    allow_methods=["*"],             
    allow_headers=["*"],             
)


@app.get("/")
def home():
    return {
        "message": "Backend is running 🚀"
    }


app.include_router(complaints.router)
app.include_router(assistant.router)
