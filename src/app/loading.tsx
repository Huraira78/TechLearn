import styles from "./_styles/status.module.scss";

export default function Loading() {
  return (
    <div className={`container ${styles.skeleton}`} aria-busy="true" aria-label="Loading">
      <div className={styles.bar} />
      <div className={styles.bar} />
      <div className={styles.bar} />
    </div>
  );
}
