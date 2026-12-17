from decimal import Decimal

from .models import Product

PRODUCTS = [
    ("Classic White T-Shirt", "tshirt", "19.99", 50),
    ("Slim Fit Blue Jeans", "jeans", "49.99", 20),
    ("Black Hoodie", "hoodie", "39.99", 4),
    ("Denim Jacket", "jacket", "79.99", 0),
    ("Summer Floral Dress", "dress", "59.99", 12),
    ("Running Sneakers", "shoes", "89.99", 3),
    ("Wool Winter Scarf", "accessory", "24.99", 30),
    ("Cotton Chino Shorts", "shorts", "29.99", 0),
]


def seed_products(db):
    if db.query(Product).count() > 0:
        return
    for name, cat, price, stock in PRODUCTS:
        db.add(Product(name=name, category=cat, price=Decimal(price), stock=stock))
    db.commit()
