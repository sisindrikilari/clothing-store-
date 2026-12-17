import logging
import time
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

from .config import CORS_ORIGINS
from .database import Base, SessionLocal, engine
from .routers import auth, products
from .seed import seed_products

log = logging.getLogger("uvicorn.error")


def wait_for_db(retries: int = 30, delay: int = 2):
    for i in range(1, retries + 1):
        try:
            with engine.connect() as conn:
                conn.execute(text("SELECT 1"))
            return
        except Exception as e:  # noqa: BLE001
            log.warning("DB not ready (%s/%s): %s", i, retries, e)
            time.sleep(delay)
    raise RuntimeError("Database not reachable")


@asynccontextmanager
async def lifespan(app: FastAPI):
    wait_for_db()
    Base.metadata.create_all(bind=engine)  # practice only; use Alembic in real projects
    with SessionLocal() as db:
        seed_products(db)
    yield


app = FastAPI(title="Clothing Store API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(products.router)


@app.get("/health")
def health():
    return {"status": "ok"}
