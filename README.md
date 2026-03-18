# Cozy Notes App

Cozy Notes is a full-stack note taking app focused on a fast “just write” workflow: notes are created instantly, edits are saved automatically, and notes are organized by color-coded categories.

## Tech stack
- Django REST API backend
- Next.js + TypeScript frontend
- SQLite database
- JWT authentication

## Core user experience (requirements)

### Authentication
- **First screen**: Signup (email + password)
- **Password visibility toggle**: Show/hide the password while typing
- **Existing users**: Can switch to the Login page (email + password)

### Default empty state + categories
- **First login (new user)**: Lands on an empty state (no notes yet)
- **Auto-created categories**: `Random Thoughts`, `School`, `Personal`
- **Create note entrypoint**: A “New note” action/icon is always available

### Notes
- **Instant creation**: Clicking “New note” immediately creates a note (no manual save)
- **Fields**: Title, content, category
- **Last edited**: Updates automatically while the user types/edits
- **Category styling**: Changing a note’s category updates the note background color to the category color
- **Close behavior**: Closing the editor returns to the notes list screen

### Notes list + filtering
- **Left sidebar**: Categories display
  - Category color
  - Category name
  - Number of notes in that category
- **Filtering**:
  - Clicking a category filters notes to that category
  - “All categories” shows all notes

### Note preview cards
Each note displays as a preview card containing:
- **Last edited date**
- **Category name**
- **Title**
- **Content preview** (truncate overflow)

### Date formatting rules
- **No year** is displayed
- If last edited is **today**: show `Today`
- If last edited is **yesterday**: show `Yesterday`
- Otherwise: show `Mon DD` (e.g., `Mar 18`)

## Pages included
- Signup
- Login
- Dashboard
- Create note
- Edit note

## Backend setup
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Backend runs at `http://localhost:8000`

## Frontend setup
```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Frontend runs at `http://localhost:3000`

## API endpoints
- `POST /api/auth/signup/`
- `POST /api/auth/login/`
- `GET /api/categories/`
- `GET /api/notes/`
- `POST /api/notes/`
- `GET /api/notes/:id/`
- `PATCH /api/notes/:id/`
- `DELETE /api/notes/:id/`

## Author & company
- **Author**: Inaldo Monteiro
- **Company**: Turbo AI
