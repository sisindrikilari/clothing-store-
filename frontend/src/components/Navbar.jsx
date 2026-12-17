import { useAuth } from "../context/AuthContext";

export default function Navbar({ onLogin, onSignup }) {
  const { user, logout } = useAuth();
  return (
    <header className="navbar">
      <h1>👕 Clothing Store</h1>
      <div className="nav-actions">
        {user ? (
          <>
            <span>Hi, {user.full_name}</span>
            <button className="btn ghost" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <button className="btn ghost" onClick={onLogin}>Login</button>
            <button className="btn" onClick={onSignup}>Sign up</button>
          </>
        )}
      </div>
    </header>
  );
}
