import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ErrorState from '../../components/ErrorState/ErrorState';
import ProductCard from '../../components/ProductCard/ProductCard';
import ProductFilters from '../../components/ProductFilters/ProductFilters';
import ProductSkeleton from '../../components/ProductSkeleton/ProductSkeleton';
import { fetchProducts } from '../../features/products/productsSlice';
import styles from './HomePage.module.css';

function createDefaultFilters(maxPrice = 0) {
  return {
    category: 'all',
    priceCap: maxPrice,
    sort: 'featured',
  };
}

function areFiltersEqual(left, right) {
  return (
    left.category === right.category &&
    left.priceCap === right.priceCap &&
    left.sort === right.sort
  );
}

function sortProducts(products, sort) {
  const sortableProducts = [...products];

  if (sort === 'price-asc') {
    sortableProducts.sort((left, right) => left.price - right.price);
  }

  if (sort === 'price-desc') {
    sortableProducts.sort((left, right) => right.price - left.price);
  }

  if (sort === 'rating-desc') {
    sortableProducts.sort(
      (left, right) => right.rating.rate - left.rating.rate,
    );
  }

  return sortableProducts;
}

function HomePage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  const [draftFilters, setDraftFilters] = useState(createDefaultFilters());
  const [appliedFilters, setAppliedFilters] = useState(createDefaultFilters());

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const categories = [...new Set(items.map((item) => item.category))];
  const maxPrice = Math.ceil(
    items.reduce((highestPrice, item) => Math.max(highestPrice, item.price), 0),
  );

  useEffect(() => {
    if (maxPrice === 0) {
      return;
    }

    setDraftFilters((currentFilters) => {
      if (currentFilters.priceCap !== 0 && currentFilters.priceCap <= maxPrice) {
        return currentFilters;
      }

      return {
        ...currentFilters,
        priceCap: maxPrice,
      };
    });

    setAppliedFilters((currentFilters) => {
      if (currentFilters.priceCap !== 0 && currentFilters.priceCap <= maxPrice) {
        return currentFilters;
      }

      return {
        ...currentFilters,
        priceCap: maxPrice,
      };
    });
  }, [maxPrice]);

  const visibleProducts = sortProducts(
    items.filter((item) => {
      const matchesCategory =
        appliedFilters.category === 'all' ||
        item.category === appliedFilters.category;
      const matchesPrice =
        appliedFilters.priceCap === 0
          ? true
          : item.price <= appliedFilters.priceCap;

      return matchesCategory && matchesPrice;
    }),
    appliedFilters.sort,
  );

  const isInitialLoading = status === 'loading' && items.length === 0;
  const showEmptyState = status === 'succeeded' && visibleProducts.length === 0;
  const hasPendingChanges = !areFiltersEqual(draftFilters, appliedFilters);

  const resetDraftFilters = () => {
    setDraftFilters(createDefaultFilters(maxPrice));
  };

  const clearAppliedFilters = () => {
    const defaultFilters = createDefaultFilters(maxPrice);
    setDraftFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
  };

  return (
    <section className={styles.page}>
      {status === 'failed' && items.length === 0 ? (
        <ErrorState message={error} onRetry={() => dispatch(fetchProducts())} />
      ) : null}

      {items.length > 0 ? (
        <ProductFilters
          categories={categories}
          filters={draftFilters}
          maxPrice={maxPrice}
          hasPendingChanges={hasPendingChanges}
          onCategoryChange={(category) =>
            setDraftFilters((currentFilters) => ({
              ...currentFilters,
              category,
            }))
          }
          onPriceChange={(priceCap) =>
            setDraftFilters((currentFilters) => ({
              ...currentFilters,
              priceCap,
            }))
          }
          onSortChange={(sort) =>
            setDraftFilters((currentFilters) => ({
              ...currentFilters,
              sort,
            }))
          }
          onApply={() => setAppliedFilters(draftFilters)}
          onReset={resetDraftFilters}
        />
      ) : null}

      {isInitialLoading ? (
        <div className={styles.grid}>
          {Array.from({ length: 8 }).map((_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </div>
      ) : null}

      {items.length > 0 ? (
        <div className={styles.grid}>
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : null}

      {showEmptyState ? (
        <section className={styles.emptyState}>
          <h2>По текущим фильтрам ничего не найдено</h2>
          <p>
            Попробуйте расширить диапазон цены или вернуться ко всем категориям.
          </p>
          <button
            type="button"
            className={styles.emptyButton}
            onClick={clearAppliedFilters}
          >
            Сбросить фильтры
          </button>
        </section>
      ) : null}
    </section>
  );
}

export default HomePage;
