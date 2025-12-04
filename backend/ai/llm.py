import os
from langchain_openai import ChatOpenAI
from dotenv import load_dotenv

load_dotenv()

def get_llm(model_name="gpt-4o", temperature=0):
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        print("WARNING: OPENAI_API_KEY not found in environment variables.")
        # Return a dummy or error if needed, but for now let LangChain handle the error or use a fallback if configured
    
    return ChatOpenAI(
        model=model_name,
        temperature=temperature,
        api_key=api_key
    )
