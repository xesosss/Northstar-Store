import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import ErrorState from '../../components/ErrorState/ErrorState';
import ProductSkeleton from '../../components/ProductSkeleton/ProductSkeleton';
import { addToCart, selectCartItems } from '../../features/cart/cartSlice';
import {
  clearSelectedProduct,
  fetchProductById,
} from '../../features/products/productsSlice';
import { formatCurrency, formatRating } from '../../utils/formatters';
import styles from './ProductPage.module.css';

function ProductPage() {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const { items, selectedProduct, selectedStatus, selectedError } = useSelector(
    (state) => state.products,
  );
  const cartItems = useSelector(selectCartItems);

  const existingProduct = items.find((item) => String(item.id) === productId);
  const resolvedProduct =
    existingProduct ||
    (selectedProduct && String(selectedProduct.id) === productId
      ? selectedProduct
      : null);

  const cartEntry = cartItems.find(
    (item) => String(item.product.id) === String(productId),
  );

  useEffect(() => {
    if (existingProduct) {
      dispatch(clearSelectedProduct());
      return;
    }

    dispatch(fetchProductById(productId));
  }, [dispatch, existingProduct, productId]);

  if (selectedStatus === 'loading' && !resolvedProduct) {
    return <ProductSkeleton variant="detail" />;
  }

  if (selectedStatus === 'failed' && !resolvedProduct) {
    return (
      <ErrorState
        title="Не удалось открыть карточку товара"
        message={selectedError}
        onRetry={() => dispatch(fetchProductById(productId))}
      />
    );
  }

  if (!resolvedProduct) {
    return (
      <ErrorState
        title="Товар не найден"
        message="Похоже, эта карточка больше недоступна или ссылка неверна."
      />
    );
  }

  return (
    <section className={styles.page}>
      <Link to="/" className={styles.backLink}>
        Вернуться в каталог
      </Link>

      <article className={styles.card}>
        <div className={styles.gallery}>
          <img
            className={styles.image}
            src={resolvedProduct.image}
            alt={resolvedProduct.title}
          />
        </div>

        <div className={styles.content}>
          <div className={styles.badges}>
            <span className={styles.badge}>{resolvedProduct.category}</span>
            <span className={styles.badge}>
              {formatRating(resolvedProduct.rating.rate)} / 5
            </span>
          </div>

          <h1 className={styles.title}>{resolvedProduct.title}</h1>

          <p className={styles.description}>{resolvedProduct.description}</p>

          <div className={styles.priceRow}>
            <strong className={styles.price}>
              {formatCurrency(resolvedProduct.price)}
            </strong>
            <span className={styles.reviewCount}>
              {resolvedProduct.rating.count} отзывов
            </span>
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => dispatch(addToCart(resolvedProduct))}
            >
              Добавить в корзину
            </button>
            <Link to="/cart" className={styles.secondaryButton}>
              Перейти в корзину
            </Link>
          </div>

          {cartEntry ? (
            <p className={styles.cartHint}>
              В корзине уже {cartEntry.quantity} шт. этого товара.
            </p>
          ) : null}

          <div className={styles.metaGrid}>
            <div className={styles.metaCard}>
              <span>Категория</span>
              <strong>{resolvedProduct.category}</strong>
            </div>
            <div className={styles.metaCard}>
              <span>Рейтинг</span>
              <strong>{formatRating(resolvedProduct.rating.rate)}</strong>
            </div>
            <div className={styles.metaCard}>
              <span>Доставка</span>
              <strong>2-4 дня</strong>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}

export default ProductPage;
