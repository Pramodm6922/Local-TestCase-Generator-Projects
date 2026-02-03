# AI Tester BluePrint: Local Test Case Generator

## 🚀 Overview
A local, privacy-focused tool that generates comprehensive test cases from natural language descriptions using the **Ollama** LLM (Llama 3.2). Built with a **FastAPI** backend and a premium **HTML/JS** frontend, following the **B.L.A.S.T.** protocol (Blueprint, Link, Architect, Stylize, Trigger) and **A.N.T.** 3-Layer Architecture.

## 🧠 System Architecture

The following diagram illustrates the data flow through the 3-Layer Architecture:

```mermaid
graph TD
    User([👤 User]) -->|1. Enters Feature Description| UI[💻 Frontend UI (HTML/JS)]
    UI -->|2. POST /generate| API[🚀 Backend API (FastAPI)]
    
    subgraph "Layer 3: Execution Tools"
        API -->|3. Calls Tool| Tool[🛠️ tools/generate_cases.py]
    end
    
    subgraph "Local Intelligence"
        Tool -->|4. Sends Prompt| Ollama[🦙 Ollama (Llama 3.2)]
        Ollama -->|5. Returns JSON| Tool
    end
    
    Tool -->|6. Validates JSON| API
    API -->|7. Returns Response| UI
    UI -->|8. Renders Cards & Badges| User
```

### 🖼️ Textual Architecture Flow
```text
[User] -> [Frontend UI] -> [FastAPI Backend] -> [Tool Script] -> [Ollama LLM]
  ^                                                                     |
  |-----------------------(Returns JSON)--------------------------------|
```

## ✨ Features
- **Local Intelligence**: Runs entirely on your machine using Ollama. No data leaves your system.
- **Structured Output**: Generates valid JSON test cases with IDs, titles, steps, and expected results.
- **Premium UI**: Dark-mode interface with glassmorphism, priority badges, and smooth animations.
- **Export Options**: Copy JSON to clipboard or download as a `.json` file.
- **Architecture**: Strict separation of concerns (Tools vs. Logic vs. UI).

## 🛠️ Prerequisites
- **Python 3.8+**
- **Ollama** installed and running (`ollama serve`).
- **Llama 3.2** model pulled (`ollama pull llama3.2`).

## 📦 Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/Pramodm6922/AI-Tester-BluePrint-Project.git
    cd AI-Tester-BluePrint-Project
    ```

2.  **Install Backend Dependencies**:
    ```bash
    pip install -r backend/requirements.txt
    ```

## 🏃‍♂️ Running the Application

1.  **Start Ollama** (if not already running):
    ```bash
    ollama serve
    ```

2.  **Start the Server**:
    ```bash
    cd backend
    python -m uvicorn server:app --host 127.0.0.1 --port 8000 --reload
    ```

3.  **Open the App**:
    Navigate to [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser.

## 🏗️ Project Structure
```
├── architecture/       # Layer 1: Technical SOPs (Logic)
├── backend/            # Layer 2: API Gateway (Navigation)
├── tools/              # Layer 3: Atomic Scripts (Execution)
│   └── generate_cases.py
├── frontend/           # Presentation Layer
├── findings.md         # Research & Project Context
├── task_plan.md        # Execution Roadmap
└── server.py           # Entry point
```

## 🤝 Contribution
Follow the B.L.A.S.T. protocol for any updates. Logic changes must be reflected in `architecture/` SOPs first.
