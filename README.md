# Django + React Login Template

This template provides a minimal Django backend with JWT login and a React frontend login page.

Prerequisites:
- Python 3.10+ (3.11 recommended)
- Node.js 16+ and npm

## Setup backend (Windows PowerShell)

```powershell
cd c:\Users\sadik\OneDrive\Desktop\HACKATHON\django_react_template\backend
python -m venv .venv; .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser  # create admin user
python manage.py runserver
```

By default, the Django server runs at http://localhost:8000

## Setup frontend

```powershell
cd c:\Users\sadik\OneDrive\Desktop\HACKATHON\django_react_template\frontend
npm install
npm start
```

The React app runs at http://localhost:3000

## How it works
- POST to `http://localhost:8000/api/auth/login/` with username and password returns a JWT `access` and `refresh` token.
- The React app stores `access` in localStorage and uses it as `Authorization: Bearer <token>` to fetch the profile at `http://localhost:8000/api/auth/profile/`.

## Files added
- Backend: `backend/` with Django settings, `app/` with simple login/profile views
- Frontend: `frontend/` with React login page and minimal code

## Notes
- This template is for development and learning. For production, secure the SECRET_KEY, set DEBUG=False, and configure allowed hosts and HTTPS, and consider refresh token rotation and secure storage for tokens.
