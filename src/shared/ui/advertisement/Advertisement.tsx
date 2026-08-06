import styles from "./advertisement.module.scss";

export const Advertisement = () => {
  return (
    <aside className={styles.advertisement} aria-label="Рэклама">
      <p>Тут можа быць ваша рэклама</p>
    </aside>
  );
};
