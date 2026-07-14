from typing import Any

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import Base
from database import engine
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class UserAnswer(BaseModel):
    answers: dict[str, Any]


@app.get("/")
def home():
    return {"message": "hello, FastAPI"}


@app.post("/analyze")
def analyze(data: UserAnswer):
    print(data.answers)
    return {"received": data.answers}
#for Entering the Data base we use Base
#for normal validation we Use Pydantic models
Base.metadata.create_all(bind=engine)
@app.post("/analyze")
def analyze(data:UserAnswer):
    db=SessionLocal()
question=question(answers=data.answers)
db.add(question)
db.commit()
db.refresh(question)
db.close()
return{
    "message":"Saved",
    "id":question.id
}


