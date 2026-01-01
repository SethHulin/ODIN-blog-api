import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function Header() {
  const { token, logout } = useAuth();

  return (
    <header>
      <Link to="/">Blog</Link>
      <nav>
        {token ? (
          <button onClick={logout}>Log Out</button>
        ) : (
          <>
            <Link to="/login">Log In</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
