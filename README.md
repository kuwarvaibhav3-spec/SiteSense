# SiteSense 

A small full-stack research/development project for extracting, refactoring and training models from processed website data. The repository contains a Django backend, a Vite + React frontend, datasets and model training artifacts (YOLO runs).

## Contents

- `backend/` — Django project and API: data processing, AI pipeline, dataset generation, and helpers.
- `frontened/` — Frontend app (Vite + React). Note the folder name is `frontened` in this repo.
- `dataset/` — Labeled dataset splits and Roboflow / YOLO configuration files.
- `runs/` — Training and inference runs (YOLO output directories).
- `media/` — Generated media, refactored zips and screenshots.

## Quick start

Prerequisites:
- Python 3.10+ (or the project's chosen interpreter)
- Node.js 18+ and npm/yarn for the frontend
- (Optional) GPU + CUDA for training/inference

Backend (Django):

1. Create and activate a virtual environment.
2. Install Python dependencies (add/adjust per your environment):

   pip install -r backend/requirements.txt

3. Run migrations and start the Django dev server:

   cd backend
   python manage.py migrate
   python manage.py runserver

API endpoints and AI pipeline utilities live under `backend/api/`.

Frontend (development):

1. Install frontend dependencies and run dev server:

   cd frontened
   npm install
   npm run dev

2. The frontend expects the backend API to be running; check `frontened/src` for configuration.

## Dataset & Training

- The `dataset/` folder contains `train/`, `valid/`, and `test/` with `images/` and `labels/` used for YOLO training.
- Training runs and model checkpoints are under `runs/detect/`.
- A pretrained model `yolov8n.pt` exists in the `backend/` folder (used as a base checkpoint).

Typical training command (example, adapt to your environment):

   # from project root or dataset tooling
   # Example: yolov8 training - adjust to your installed package

## Development notes

- Data-processing, refactoring and model generation code is primarily in `backend/api/` (see `ai_pipeline.py`, `refactor_engine.py`, `train_dataset.py`).
- Persistent DB: `backend/db.sqlite3` (keep backups before destructive changes).
- Mock data generator: `backend/api/generate_mock_data.py` for local testing.

## Tests

- Basic unit tests (Django) live in `backend/api/tests.py`. Run with:

   cd backend
   python manage.py test

## License & acknowledgements

This repo is a private/work-in-progress research project. Add or update a `LICENSE` file as needed.

---
For questions or help running the project, open an issue or message the maintainer.
