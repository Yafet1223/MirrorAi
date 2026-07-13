from typing import Any

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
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
