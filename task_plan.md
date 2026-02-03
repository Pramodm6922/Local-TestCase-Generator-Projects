# Task Plan

## Phase 1: Planning and Setup
- [ ] Define requirements and scope
- [ ] Initialize project structure
- [ ] Create `gemini.md` (Project Constitution)
- [ ] Define data schemas

## Phase 2: Implementation
### Backend (Python/FastAPI)
- [x] Set up Python environment and dependencies (`fastapi`, `uvicorn`, `ollama`).
- [x] Create `backend/server.py` and API endpoints.
- [x] Implement `TestCaseGenerator` class with Ollama integration.
- [x] Implement System Prompt for JSON enforcement.
- [x] Add CORS middleware.

### Frontend (Html/Css/JS) -> *Changed from React due to missing Node*
- [x] Create `frontend` directory.
- [x] Create `index.html` (Chat Interface).
- [x] Create `style.css` (Premium Design, Dark Mode).
- [x] Create `script.js` (API Integration).
- [x] Serve frontend via FastAPI static mount.

## Phase 3: Testing and Refinement
- [ ] Validate end-to-end flow (UI -> Backend -> Ollama -> UI).

## Phase 3: Testing and Refinement
- [ ] Validate end-to-end flow (UI -> Backend -> Ollama -> UI).
- [ ] Test with "Login Page" example.
- [ ] Refine Prompt Engineering for better JSON structure.
- [ ] Polish UI (animations, glassmorphism).
