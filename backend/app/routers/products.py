from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..deps import get_current_user
from ..models import Product, User
from ..schemas import AvailabilityOut, ProductOut

router = APIRouter(prefix="/api/products", tags=["products"])


def stock_status(stock: int) -> str:
    if stock <= 0:
        return "out_of_stock"
    if stock <= 5:
        return "low_stock"
    return "in_stock"


@router.get("", response_model=list[ProductOut])
def price_list(db: Session = Depends(get_db)):
    """Public price list."""
    return db.query(Product).order_by(Product.id).all()


@router.get("/availability", response_model=list[AvailabilityOut])
def availability(db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    """Stock info, only for logged-in users."""
    return [
        AvailabilityOut(product_id=p.id, stock=p.stock, status=stock_status(p.stock))
        for p in db.query(Product).order_by(Product.id).all()
    ]
