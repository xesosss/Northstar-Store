import styles from './ErrorState.module.css';

function ErrorState({
  title = 'Что-то пошло не так',
  message,
  actionLabel = 'Повторить',
  onRetry,
}) {
  return (
    <section className={styles.card}>
      <span className={styles.eyebrow}>Ошибка загрузки</span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.message}>{message}</p>
      {onRetry ? (
        <button type="button" className={styles.button} onClick={onRetry}>
          {actionLabel}
        </button>
      ) : null}
    </section>
  );
}

export default ErrorState;
