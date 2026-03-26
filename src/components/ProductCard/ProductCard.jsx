import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addToCart } from '../../features/cart/cartSlice';
import { formatCurrency, formatRating } from '../../utils/formatters';
import styles from './ProductCard.module.css';

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.preview}>
        <div className={styles.imageShell}>
          <img
            className={styles.image}
            src={product.image}
            alt={product.title}
            loading="lazy"
          />
        </div>

        <div className={styles.content}>
          <span className={styles.category}>{product.category}</span>
          <h3 className={styles.title}>{product.title}</h3>
          <div className={styles.metrics}>
            <span>{formatCurrency(product.price)}</span>
            <span>
              {formatRating(product.rating.rate)} / {product.rating.count} отзывов
            </span>
          </div>
        </div>
      </Link>

      <div className={styles.actions}>
        <Link to={`/product/${product.id}`} className={styles.secondaryButton}>
          Подробнее
        </Link>
        <button
          type="button"
          className={styles.primaryButton}
          onClick={() => dispatch(addToCart(product))}
        >
          В корзину
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
