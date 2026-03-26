import styles from './ProductSkeleton.module.css';

function ProductSkeleton({ variant = 'card' }) {
  if (variant === 'detail') {
    return (
      <div className={`${styles.detail} ${styles.skeleton}`}>
        <div className={styles.detailImage} />
        <div className={styles.detailContent}>
          <div className={styles.badges}>
            <span className={styles.badge} />
            <span className={styles.badge} />
          </div>
          <div className={styles.detailTitle} />
          <div className={styles.detailLine} />
          <div className={styles.detailLine} />
          <div className={`${styles.detailLine} ${styles.shortLine}`} />
          <div className={styles.priceLine} />
          <div className={styles.actionLine} />
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.card} ${styles.skeleton}`}>
      <div className={styles.cardImage} />
      <div className={styles.cardLine} />
      <div className={`${styles.cardLine} ${styles.shortLine}`} />
      <div className={styles.cardFooter}>
        <span className={styles.priceStub} />
        <span className={styles.ratingStub} />
      </div>
      <div className={styles.buttonLine} />
    </div>
  );
}

export default ProductSkeleton;
