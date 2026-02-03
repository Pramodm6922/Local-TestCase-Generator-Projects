# AI Tester BluePrint: Local Test Case Generator

## 🚀 Overview
A local, privacy-focused tool that generates comprehensive test cases from natural language descriptions using the **Ollama** LLM (Llama 3.2). Built with a **FastAPI** backend and a premium **HTML/JS** frontend, following the **B.L.A.S.T.** protocol (Blueprint, Link, Architect, Stylize, Trigger) and **A.N.T.** 3-Layer Architecture.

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
├── architecture/       # Technical SOPs (Layer 1)
├── backend/           # FastAPI Server API Layer
├── frontend/          # HTML/CSS/JS Assets
├── tools/             # Atomic, Deterministic Tools (Layer 3)
│   └── generate_cases.py
├── findings.md        # Research & Notes
├── task_plan.md       # Project Roadmap
└── server.py          # Entry point
```

## 🤝 Contribution
Follow the B.L.A.S.T. protocol for any updates. logic changes must be reflected in `architecture/` SOPs first.
