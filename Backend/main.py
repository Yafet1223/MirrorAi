from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.exc import SQLAlchemyError

from database import SessionLocal, engine
from models import Base, Question


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)


class UserAnswer(BaseModel):
    answers: dict[str, Any]


@app.get("/")
def home():
    return {"message": "hello, FastAPI"}


@app.post("/analyze")
def analyze(data: UserAnswer):
    db = None
    try:
        db = SessionLocal()
        question = Question(answers=data.answers)
        db.add(question)
        db.commit()
        db.refresh(question)
        return {"message": "Saved", "id": question.id}
    except SQLAlchemyError as exc:
        if db is not None:
            db.rollback()
        raise HTTPException(status_code=500, detail=str(exc))
    finally:
        if db is not None:
            db.close()



