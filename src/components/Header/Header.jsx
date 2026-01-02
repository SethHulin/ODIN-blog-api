import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import styles from "./Header.module.css";

export default function Header() {
  const { token, logout } = useAuth();

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.brand}>
        Blog
      </Link>
      <nav className={styles.nav}>
        {token ? (
          <button onClick={logout} className={styles.logout}>
            Log Out
          </button>
        ) : (
          <>
            <Link to="/login" className={styles.link}>
              Log In
            </Link>
            <Link to="/register" className={styles.link}>
              Register
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
