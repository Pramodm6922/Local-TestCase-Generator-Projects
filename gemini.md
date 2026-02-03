# Project Constitution (gemini.md)

## Data Schemas

### Test Case Object
```json
{
  "id": "TC-XXX",
  "title": "Verify that user can login with valid credentials",
  "description": "Ensure the user can access the dashboard after entering correct username and password.",
  "preconditions": "User is on the login page.",
  "steps": [
    "Enter valid username.",
    "Enter valid password.",
    "Click Login button."
  ],
  "expected_result": "User is redirected to the dashboard.",
  "priority": "High"
}
```

### API Payload (Frontend -> Backend)
```json
{
  "prompt": "User input describing the feature to test",
  "model": "llama3.2" // or configured model
}
```

### API Response (Backend -> Frontend)
```json
{
  "success": true,
  "data": {
    "test_cases": [ ...array of Test Case Objects... ]
  },
  "error": null
}
```

## Behavioral Rules
- **Formatting**: Output must be strict JSON.
- **Completeness**: Always include Id, Title, Steps, and Expected Result.
- **User Input**: Generate test cases strictly based on the user's input/requirements.
- **Technology**: 
    - Frontend: Vite + React (Premium Design).
    - Backend: Python (FastAPI/Flask) for Ollama orchestration.
    - AI: Ollama (llama3.2).
- **Error Handling**: Gracefully handle invalid JSON responses from LLM.

## Architectural Invariants
- A.N.T. 3-layer architecture.
- Local execution via Ollama.
- No external cloud dependencies for generation.
