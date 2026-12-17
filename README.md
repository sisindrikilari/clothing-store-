# Clothing Store (practice project)

```
clothing-store/
├── backend/            FastAPI + SQLAlchemy + MySQL
│   ├── app/
│   │   ├── main.py         app, CORS, startup (wait for DB, create tables, seed)
│   │   ├── config.py       env vars
│   │   ├── database.py     engine / session
│   │   ├── models.py       users, products tables
│   │   ├── schemas.py      request/response models
│   │   ├── security.py     bcrypt + JWT
│   │   ├── deps.py         get_current_user
│   │   ├── seed.py         sample products
│   │   └── routers/        auth.py, products.py
│   ├── requirements.txt
│   └── .env.example
└── frontend/           React (Vite)
    └── src/
        ├── api/client.js
        ├── context/AuthContext.jsx
        ├── components/     Navbar, AuthModal, ProductCard
        ├── App.jsx
        └── styles.css
```

## Run locally

### 1. MySQL
```bash
docker run -d --name shop-mysql -p 3306:3306 \
  -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=shopdb \
  -e MYSQL_USER=shop -e MYSQL_PASSWORD=shoppass mysql:8
```

### 2. Backend
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
export $(grep -v '^#' .env.example | xargs)
uvicorn app.main:app --reload --port 8000
```
Docs: http://localhost:8000/docs  |  Health: http://localhost:8000/health

### 3. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Open http://localhost:5173

## API

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | /api/auth/signup | no | create user, returns token |
| POST | /api/auth/login | no | returns token |
| GET | /api/auth/me | yes | current user |
| GET | /api/products | no | price list |
| GET | /api/products/availability | yes | stock per product |
| GET | /health | no | k8s probes |

## Env vars for EKS (backend)
DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, SECRET_KEY, CORS_ORIGINS
(put the DB password and SECRET_KEY in a Secret). Frontend needs VITE_API_URL at build time.
