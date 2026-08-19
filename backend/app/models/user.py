from sqlalchemy import String
from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship,
)
from app.db.database import Base
from app.models.conversation import Conversation

class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(
        primary_key = True,
        index = True,
    )

    email: Mapped[str] = mapped_column(
        String,
        unique = True,
        nullable = False,
        index = True,
    )

    hashed_password: Mapped[str] = mapped_column(
        String,
        nullable = False,
    )
    
    conversations = relationship(
        "Conversation",
        back_populates="user",
        cascade="all, delete-orphan",
    )