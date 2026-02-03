# Findings

## Research
### Local Test Case Generation with Ollama
- **Method**: Use `ollama-python` library (official) to interact with local LLMs (Llama 3, CodeLlama).
- **Core Concept**: 
  - Prompt Engineering: Construct prompts to ask for test cases in specific formats.
  - Function Calling: Use Ollama's function calling features (if available/supported by model) or JSON mode to enforce structured output (JSON).
- **Architecture**:
  - Python script interacts with Ollama API (localhost:11434).
  - Input: Prompt file or string (user requirement).
  - Output: JSON structured test cases (or Code based on request).
- **Dependencies**: `ollama`, `pydantic` (for schema validation if using structured output).

## Protocol
- B.L.A.S.T. (Blueprints, Link, Architect, Stylize, Trigger)
