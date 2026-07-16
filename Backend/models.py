from sqlalchemy import Column,Integer,JSON
from sqlalchemy.orm import declarative_base 
#SQLAlchemy is for your database, and Pydantic is for your application's data validation.
Base=declarative_base()
class Question(Base):
    __tablename__="question"
    id = Column(Integer, primary_key=True, index=True)
    answers=Column(JSON)
    
