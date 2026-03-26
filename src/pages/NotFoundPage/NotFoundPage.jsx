import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

function NotFoundPage() {
  return (
    <section className={styles.page}>
      <span className={styles.eyebrow}>404</span>
      <h1>Такой страницы нет</h1>
      <p>
        Возможно, ссылка устарела. Вернитесь в каталог и продолжите покупки с
        главной страницы.
      </p>
      <Link to="/" className={styles.button}>
        На главную
      </Link>
    </section>
  );
}

export default NotFoundPage;
