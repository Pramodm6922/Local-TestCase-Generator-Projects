import ollama
import json
import sys

def generate_test_cases_tool(prompt: str, model: str = "llama3.2") -> dict:
    """
    Stand-alone tool to generate test cases.
    Can be imported or run via CLI.
    """
    system_prompt = """
    You are an expert QA Automation Engineer. Your task is to generate detailed test cases based on the user's feature description.
    
    CRITICAL RULES:
    1. You must output ONLY valid JSON.
    2. Do not include markdown formatting like ```json ... ```.
    3. The output must strictly follow this schema:
    {
        "test_cases": [
            {
                "id": "TC-001",
                "title": "Short title",
                "description": "Detailed description",
                "preconditions": "Preconditions if any",
                "steps": ["Step 1", "Step 2"],
                "expected_result": "Result",
                "priority": "High/Medium/Low"
            }
        ]
    }
    4. Generate at least 3-5 diverse test cases (positive, negative, edge cases).
    """

    try:
        response = ollama.chat(model=model, messages=[
            {'role': 'system', 'content': system_prompt},
            {'role': 'user', 'content': prompt},
        ], format='json')

        content = response['message']['content']
        data = json.loads(content)
        
        if "test_cases" not in data:
             if isinstance(data, list):
                 data = {"test_cases": data}
             else:
                 raise ValueError("Invalid JSON structure: missing 'test_cases' key")

        return data

    except Exception as e:
        return {"error": str(e), "test_cases": []}

if __name__ == "__main__":
    # creating CLI interface for the tool
    if len(sys.argv) > 1:
        user_prompt = " ".join(sys.argv[1:])
        result = generate_test_cases_tool(user_prompt)
        print(json.dumps(result, indent=2))
    else:
        print("Usage: python generate_cases.py <prompt>")
