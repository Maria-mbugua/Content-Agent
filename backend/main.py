from fastapi import FastAPI, HTTPException, Depends
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
import models, database, agents
from database import engine, get_db
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

# Initialize database
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Content Pipeline API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development, allow all origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ContentTopic(BaseModel):
    topic: str
    platforms: List[str]

class PostResponse(BaseModel):
    id: int
    topic: str
    platform: str
    final_content: str
    status: str

@app.get("/")
async def root():
    return {"message": "AI Content Pipeline API is running"}

@app.post("/generate", response_model=List[PostResponse])
async def generate_content(topic: ContentTopic, db: Session = Depends(get_db)):
    try:
        # Run CrewAI pipeline
        pipeline_results = agents.run_content_pipeline(topic.topic, topic.platforms)
        
        db_posts = []
        for result in pipeline_results:
            post = models.ContentPost(
                topic=topic.topic,
                platform=result["platform"],
                raw_content=result["raw_drafts"],
                final_content=result["final_content"],
                status=models.PostStatus.EDITED
            )
            db.add(post)
            db_posts.append(post)
        
        db.commit()
        for post in db_posts:
            db.refresh(post)
            
        return db_posts
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/posts", response_model=List[PostResponse])
async def get_posts(db: Session = Depends(get_db)):
    return db.query(models.ContentPost).all()

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
