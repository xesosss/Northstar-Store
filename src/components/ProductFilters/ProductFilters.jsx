import { formatCurrency } from '../../utils/formatters';
import styles from './ProductFilters.module.css';

function ProductFilters({
  categories,
  filters,
  maxPrice,
  hasPendingChanges,
  onCategoryChange,
  onPriceChange,
  onSortChange,
  onApply,
  onReset,
}) {
  const resolvedMaxPrice = Math.max(maxPrice, 0);
  const resolvedValue = Math.min(filters.priceCap || 0, resolvedMaxPrice);

  return (
    <form
      className={styles.filters}
      onSubmit={(event) => {
        event.preventDefault();
        onApply();
      }}
    >
      <div className={styles.controls}>
        <label className={styles.field}>
          <span>Категория</span>
          <select
            value={filters.category}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <option value="all">Все категории</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className={`${styles.field} ${styles.rangeField}`}>
          <div className={styles.fieldHeader}>
            <span>Цена до</span>
            <strong>{formatCurrency(resolvedValue)}</strong>
          </div>
          <input
            type="range"
            min="0"
            max={resolvedMaxPrice || 1}
            step="1"
            value={resolvedValue}
            onChange={(event) => onPriceChange(Number(event.target.value))}
            disabled={!resolvedMaxPrice}
          />
        </label>

        <label className={styles.field}>
          <span>Сортировка</span>
          <select
            value={filters.sort}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="featured">По умолчанию</option>
            <option value="price-asc">Цена: по возрастанию</option>
            <option value="price-desc">Цена: по убыванию</option>
            <option value="rating-desc">Рейтинг: сначала лучшие</option>
          </select>
        </label>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={onReset}
          >
            Сбросить
          </button>
          <button
            type="submit"
            className={styles.primaryButton}
            disabled={!hasPendingChanges}
          >
            Применить
          </button>
        </div>
      </div>
    </form>
  );
}

export default ProductFilters;
