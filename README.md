# 🎬 CinemaSangama

**Kannada, Hindi and English movies in one place.**

A full stack movie streaming web app built with React and Django REST Framework.

🔗 **Live site:** https://cinemasangama.netlify.app
⚙️ **API:** https://cineama-sangama.onrender.com

> The backend runs on a free plan, so the first request can take about a minute.

## Screenshots

| Landing page | Register |
|---|---|
| ![Landing page](https://github.com/Sumarmahadev/Cineama-Sangama/blob/b533af426cc25beb90a346ca6ea70d470cdfb6d6/backend/images/Slanding.png) | ![Register page](https://github.com/Sumarmahadev/Cineama-Sangama/blob/b533af426cc25beb90a346ca6ea70d470cdfb6d6/backend/images/Sregister.png) |

| Home | Video player |
|---|---|
| ![Home](https://github.com/Sumarmahadev/Cineama-Sangama/blob/b533af426cc25beb90a346ca6ea70d470cdfb6d6/backend/images/Home%20page%20.png) | ![Video player](https://github.com/Sumarmahadev/Cineama-Sangama/blob/b533af426cc25beb90a346ca6ea70d470cdfb6d6/backend/images/Svideo.png) |

## Features

- 🔐 **Accounts**: register and log in with email (JWT tokens)
- 🌐 **Movies by language**: Kannada, Hindi and English rows, each with a "See all" page
- 🎞️ **Trailer banner**: a random trailer on the home page, with mute and unmute
- ▶️ **Custom video player**: seek, skip 10 seconds, volume, playback speed, fullscreen
- ⌨️ **Keyboard shortcuts**: Space (play/pause), ← → (skip), ↑ ↓ (volume), M (mute), F (fullscreen)
- ❤️ **Favourites**: saved per user in the browser
- 🛠️ **Admin panel**: add and manage movies with Django admin

## How it works

```mermaid
flowchart LR
  A[React app<br/>Netlify] -- REST API --> B[Django REST Framework<br/>Render]
  B --> C[(PostgreSQL<br/>Neon)]
  B -- posters and videos --> D[Media folder]
```

1. The React app asks the API for movies.
2. Django reads the movie details from PostgreSQL and returns JSON.
3. Posters and videos are served from the backend's media folder.

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React 19, Vite, React Router, Tailwind CSS |
| Forms | React Hook Form, Zod |
| Backend | Python, Django 5.2, Django REST Framework |
| Login | Simple JWT |
| Database | PostgreSQL (Neon) |
| Hosting | Netlify (frontend), Render (backend) |

## Project structure

```
Cineama-Sangama/
├── backend/
│   ├── Movie/        settings and main URLs
│   ├── App/          movies (model, API, admin)
│   └── User/         custom user, register, login
└── movie/            React app
    └── src/
        ├── Api/Auth/         login and register pages
        ├── Context/          login state
        ├── components/       navbar, movie card, movie row
        ├── pages/            landing, home, movie list, favourites
        ├── lang/             movie details and trailer banner
        └── VideoControler/   video player
```

## Run it on your computer

You need **Python 3.10+**, **Node.js (LTS)** and **PostgreSQL**.

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
```
Create `backend/.env`:
```
SECRET_KEY=your-long-random-text
DEBUG=True
DB_NAME=your_database
DB_USER=your_user
DB_PASSWORD=your_password
DB_HOST=127.0.0.1
DB_PORT=5432
DB_SSLMODE=disable
```
For Neon, use its connection details and set `DB_SSLMODE=require`.

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend
```bash
cd movie
npm install
npm run dev
```
Open http://localhost:5173. Add movies at http://127.0.0.1:8000/admin/.

## API

| Method | Route | What it does |
|---|---|---|
| GET | `/api/movies/` | All movies (`?language=Kannada` to filter) |
| GET | `/api/movies/<id>/` | One movie |
| POST | `/api/auth/register/` | Create an account |
| POST | `/api/auth/login/` | Log in, returns tokens |
| POST | `/api/auth/refresh/` | Get a new access token |

## Known limits

- Files uploaded on the free Render plan are lost on restart or redeploy.
- Favourites stay in one browser and do not sync across devices.

## Roadmap

- [ ] Cloud storage for posters and videos
- [ ] Favourites saved in the database
- [ ] Movie search
