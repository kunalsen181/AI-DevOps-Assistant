from sqlalchemy.orm import Session
from app.models.conversation import Conversation

def create_conversation(
    db: Session,
    user_id: int,
    title: str,
):
    conversation = Conversation(
        user_id=user_id,
        title=title,
    )
    
    db.add(conversation)
    db.commit()
    db.refresh(conversation)
    
    return conversation

def get_conversations_by_user(
    db: Session,
    user_id: int,
):
    conversations = (
        db.query(Conversation)
        .filter(Conversation.user_id == user_id)
        .order_by(
            Conversation.created_at.desc(),
        )
        .all()
    )
    
    return conversations

def get_conversation_by_id(
    db: Session,
    conversation_id: int,
):
    conversation = (
        db.query(Conversation)
        .filter(Conversation.id == conversation_id)
        .first()
    )
    
    return conversation

def delete_conversation(
    db: Session,
    conversation: Conversation,
):
    db.delete(conversation)
    db.commit()
    
def update_conversation_title(
    db: Session,
    conversation: Conversation,
    title: str,
):
    conversation.title = title

    db.commit()

    db.refresh(conversation)

    return conversation

def update_conversation(
    db: Session,
    conversation: Conversation,
    title: str,
):
    conversation.title = title

    db.commit()
    db.refresh(conversation)

    return conversation
    

