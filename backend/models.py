from sqlalchemy import Column, Integer, String, Text, DateTime, Enum
from database import Base
import datetime
import enum

class PostStatus(str, enum.Enum):
    DRAFT = "draft"
    EDITED = "edited"
    SCHEDULED = "scheduled"
    PUBLISHED = "published"

class ContentPost(Base):
    __tablename__ = "posts"

    id = Column(Integer, primary_key=True, index=True)
    topic = Column(String)
    platform = Column(String)
    raw_content = Column(Text)
    final_content = Column(Text)
    status = Column(String, default=PostStatus.DRAFT)
    scheduled_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
