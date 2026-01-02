import { Link } from "react-router-dom";
import styles from "./ErrorPage.module.css";

export default function ErrorPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Page Not Found</h1>
      <p className={styles.message}>Sorry, the page you're looking for doesn't exist.</p>
      <Link to="/">Go Home</Link>
    </div>
  );
}
