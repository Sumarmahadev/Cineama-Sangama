# CinemaSangama

A movie streaming web app for Kannada, Hindi and English films.

## Features
- Register and log in with email (JWT)
- Movies grouped by language, with a trailer banner
- Custom video player with keyboard shortcuts
- Favourites saved per user in the browser

## Tech stack
React, Vite, Tailwind CSS, Django REST Framework, PostgreSQL

## Run the backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Linux/Mac: source venv/bin/activate
pip install -r requirements.txt
copy .env.example .env       # Linux/Mac: cp .env.example .env
# fill in .env, then:
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

## Run the frontend
```bash
cd movie
npm install
npm run dev
```
Open http://localhost:5173 and add movies at http://127.0.0.1:8000/admin.
