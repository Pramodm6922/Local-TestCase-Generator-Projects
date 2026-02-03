from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import sys
import os

# Add tools directory to path to import the tool
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))
from tools.generate_cases import generate_test_cases_tool

app = FastAPI(title="Local Test Case Generator")

# Allow CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GenerateRequest(BaseModel):
    prompt: str
    model: str = "llama3.2"

@app.post("/generate")
async def generate_test_cases(request: GenerateRequest):
    try:
        # Use the atomic tool function
        result = generate_test_cases_tool(request.prompt, request.model)
        
        if "error" in result and result["error"]:
            raise HTTPException(status_code=500, detail=result["error"])
            
        return {"success": True, "data": result, "error": None}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Mount Frontend
app.mount("/", StaticFiles(directory="../frontend", html=True), name="frontend")
