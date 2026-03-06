import os
from openai import OpenAI
from typing import List
from dotenv import load_dotenv

load_dotenv()

# Use direct OpenAI client for maximum compatibility with Python 3.9
client = OpenAI()

class ContentAgents:
    def __init__(self):
        self.model = "gpt-4o"

    def generate_drafts(self, topic: str, platform: str) -> str:
        prompt = f"""
        You are a Social Media Content Strategist.
        Goal: Generate 3 engaging LinkedIn post drafts about "{topic}" for the platform {platform}.
        Each post should include a hook, value, and call-to-action.
        Format the output clearly with Draft 1, Draft 2, Draft 3.
        """
        response = client.chat.completions.create(
            model=self.model,
            messages=[
                {"role": "system", "content": "You are an expert social media manager."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7
        )
        return response.choices[0].message.content

    def edit_content(self, raw_drafts: str, platform: str) -> str:
        prompt = f"""
        You are a Professional Content Editor.
        Goal: Refine the following {platform} drafts into one polished, high-performing post.
        Drafts: "{raw_drafts}"
        
        Instructions:
        1. Correct any grammar.
        2. Improve clarity and brevity.
        3. Optimize for {platform} engagement.
        4. Add relevant hashtags.
        5. Include a clear layout.
        """
        response = client.chat.completions.create(
            model=self.model,
            messages=[
                {"role": "system", "content": "You are a professional editor focused on social media metrics."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.5
        )
        return response.choices[0].message.content

agents_instance = ContentAgents()

def run_content_pipeline(topic: str, platforms: List[str]):
    all_results = []

    for platform in platforms:
        # Step 1: Generate
        raw_drafts = agents_instance.generate_drafts(topic, platform)
        
        # Step 2: Edit
        final_content = agents_instance.edit_content(raw_drafts, platform)

        all_results.append({
            "platform": platform,
            "raw_drafts": raw_drafts,
            "final_content": final_content
        })

    return all_results
