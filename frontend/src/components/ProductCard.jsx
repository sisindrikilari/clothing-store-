const EMOJI = {
  tshirt: "👕", jeans: "👖", hoodie: "🧥", jacket: "🧥",
  dress: "👗", shoes: "👟", accessory: "🧣", shorts: "🩳",
};

const LABEL = {
  in_stock: "In stock",
  low_stock: "Low stock",
  out_of_stock: "Out of stock",
};

export default function ProductCard({ product, availability, loggedIn }) {
  return (
    <div className="card">
      <div className="thumb">{EMOJI[product.category] || "🛍️"}</div>
      <h3>{product.name}</h3>
      <p className="price">${Number(product.price).toFixed(2)}</p>

      {loggedIn ? (
        availability ? (
          <span className={`badge ${availability.status}`}>
            {LABEL[availability.status]}
            {availability.status !== "out_of_stock" && ` (${availability.stock})`}
          </span>
        ) : (
          <span className="badge">Checking...</span>
        )
      ) : (
        <span className="badge muted">Login to see availability</span>
      )}
    </div>
  );
}
