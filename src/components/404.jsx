import styles from "../styles/notFound.module.css";

export function NotFound() {
  return (
    <div className={styles.notFoundContainer}>
      <div className={styles.page}>
        <h1>404</h1>
        <h3>Page Not Found</h3>
      </div>
    </div>
  );
}
