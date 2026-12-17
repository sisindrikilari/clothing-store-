import { useEffect, useState } from "react";
import { api } from "./api/client";
import { useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import AuthModal from "./components/AuthModal";
import ProductCard from "./components/ProductCard";

export default function App() {
  const { token, user, loading } = useAuth();
  const [products, setProducts] = useState([]);
  const [availability, setAvailability] = useState({});
  const [modal, setModal] = useState(null); // null | "login" | "signup"
  const [error, setError] = useState("");

  // price list: public
  useEffect(() => {
    api.products().then(setProducts).catch((e) => setError(e.message));
  }, []);

  // availability: only when logged in
  useEffect(() => {
    if (!user) {
      setAvailability({});
      return;
    }
    api
      .availability(token)
      .then((rows) => setAvailability(Object.fromEntries(rows.map((r) => [r.product_id, r]))))
      .catch((e) => setError(e.message));
  }, [user, token]);

  if (loading) return <p className="center">Loading...</p>;

  return (
    <>
      <Navbar onLogin={() => setModal("login")} onSignup={() => setModal("signup")} />

      <main className="container">
        <h2>Our collection</h2>
        {error && <p className="error">{error}</p>}
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} availability={availability[p.id]} loggedIn={!!user} />
          ))}
        </div>
      </main>

      {modal && !user && <AuthModal mode={modal} setMode={setModal} onClose={() => setModal(null)} />}
    </>
  );
}
