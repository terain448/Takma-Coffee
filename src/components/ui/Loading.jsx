import styles from "./Loading.module.css";

function Loading() {
  return (
    <div className={styles.loading}>
      <div className={styles.spinner}></div>

      <h2 className={styles.title}>
        Takma Coffee
      </h2>

      <p className={styles.text}>
        Takma Kafana, Kahveyle Rahatla.
      </p>
    </div>
  );
}

export default Loading;