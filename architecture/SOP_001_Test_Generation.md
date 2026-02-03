# SOP 001: Test Case Generation

## Goal
To generate a list of structured test cases (JSON) and save/return them based on a user's natural language description.

## Inputs
- **User Prompt**: String (e.g., "Login page with email validation").
- **Model**: String (default: "llama3.2").

## Process Flow
1. **Input Validation**: Ensure prompt is not empty.
2. **System Prompt Construction**:
   - Inject specific instructions for JSON formatting.
   - Enforce schema: `id`, `title`, `steps`, `expected_result`, `priority`.
3. **LLM Execution (Tool)**:
   - Call `ollama.chat` (or `generate`) with `format='json'`.
   - Timeout handling (default 30s).
4. **Output Validation**:
   - Parse JSON.
   - Check for `test_cases` key.
   - If invalid JSON, retry once (optional) or return Error.
5. **Formatting**:
   - Ensure the structure matches the interface expectations.

## Edge Cases
- **Ollama Offline**: Return explicit error "Ollama connection failed".
- **Invalid JSON**: The model returns text instead of JSON. Action: Raise `ValueError`.
- **Hallucination**: Model invents fields. Action: Schema validation (Pydantic helps here, currently manual check).

## Associated Tools
- `backend/generator.py` (Implementation of this SOP).
- `tools/verify_ollama.py` (Health check).
