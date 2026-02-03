import ollama
import sys

def verify_ollama_connection():
    print("Initiating Handshake with Ollama...")
    try:
        # 1. Check if we can list models (Basic connectivity)
        print("1. Listing available models...")
        response = ollama.list()
        
        # Accessing models from the ListResponse object
        # Depending on version, it might be an object with a 'models' attribute or iterable
        if hasattr(response, 'models'):
            models_list = response.models
        else:
            models_list = response # Fallback if it's already a list or dict-like

        if not models_list:
            print("WARNING: No models found. Connection established but no models available.")
        else:
            print(f"   Success. Found models.")
            # Iterating safely
            for m in list(models_list)[:3]:
                 # Handle if model is object or dict
                 name = m.model if hasattr(m, 'model') else m.get('name', 'Unknown')
                 print(f"   - {name}")

        # 2. Check if specific model exists (llama3.2)
        target_model = "llama3.2"
        # Robust check
        found = False
        for m in models_list:
            name = m.model if hasattr(m, 'model') else m.get('name', '')
            if target_model in name:
                found = True
                break
        
        if not found:
            print(f"WARNING: Target model '{target_model}' not found in list.")
            print(f"Please run: ollama pull {target_model}")
        else:
            print(f"2. Target model '{target_model}' confirmed available.")

        # 3. Test Generation (Functional Handshake)
        print("3. Testing generation capability...")
        response = ollama.generate(model=target_model, prompt="Hello", stream=False)
        # Handle GenerateResponse object
        content = response.response if hasattr(response, 'response') else response.get('response', '')
        print(f"   Response received: {content[:50]}...")
        
        print("\n✅ HANDSHAKE SUCCESSFUL: Link to Ollama is active and responsive.")
        return True

    except Exception as e:
        print(f"\n❌ HANDSHAKE FAILED: Could not connect to Ollama.")
        print(f"Error details: {e}")
        print("Ensure Ollama is running (try visiting localhost:11434 in browser).")
        return False

if __name__ == "__main__":
    success = verify_ollama_connection()
    if not success:
        sys.exit(1)
