import styles from "./advertisement.module.scss";

export const Advertisement = () => {
  return (
    <aside className={styles.advertisement} aria-label="Реклама">
      <p>Здесь может быть ваша реклама</p>
    </aside>
  );
};
