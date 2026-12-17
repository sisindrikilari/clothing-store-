import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AuthModal({ mode, setMode, onClose }) {
  const { login, signup } = useAuth();
  const [form, setForm] = useState({ full_name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const isSignup = mode === "signup";
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (isSignup) await signup(form.full_name, form.email, form.password);
      else await login(form.email, form.password);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="overlay" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <h2>{isSignup ? "Create account" : "Welcome back"}</h2>

        {isSignup && (
          <input placeholder="Full name" value={form.full_name} onChange={set("full_name")} required />
        )}
        <input type="email" placeholder="Email" value={form.email} onChange={set("email")} required />
        <input
          type="password"
          placeholder="Password (min 6 chars)"
          value={form.password}
          onChange={set("password")}
          minLength={6}
          required
        />

        {error && <p className="error">{error}</p>}

        <button className="btn" disabled={busy}>
          {busy ? "Please wait..." : isSignup ? "Sign up" : "Login"}
        </button>

        <p className="switch">
          {isSignup ? "Already have an account?" : "New user?"}{" "}
          <a href="#" onClick={(e) => { e.preventDefault(); setError(""); setMode(isSignup ? "login" : "signup"); }}>
            {isSignup ? "Login" : "Sign up"}
          </a>
        </p>
      </form>
    </div>
  );
}
