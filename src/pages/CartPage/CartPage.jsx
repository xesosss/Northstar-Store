import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import QuantityControl from "../../components/QuantityControl/QuantityControl";
import {
  removeFromCart,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
  updateQuantity,
} from "../../features/cart/cartSlice";
import { formatCurrency } from "../../utils/formatters";
import styles from "./CartPage.module.css";

function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const cartCount = useSelector(selectCartCount);
  const cartTotal = useSelector(selectCartTotal);

  if (items.length === 0) {
    return (
      <section className={styles.emptyState}>
        <span className={styles.eyebrow}>Корзина пуста</span>
        <h1>Добавьте хотя бы один товар, чтобы перейти к оформлению</h1>
        <p>
          После добавления позиции вы сможете менять количество, следить за
          суммой и оформить заказ в несколько шагов.
        </p>
        <Link to="/" className={styles.primaryButton}>
          Перейти в каталог
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <div className={styles.list}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Корзина</span>
          <h1>Проверьте состав заказа перед оплатой</h1>
        </div>

        {items.map(({ product, quantity }) => (
          <article key={product.id} className={styles.item}>
            <div className={styles.imageShell}>
              <img
                className={styles.image}
                src={product.image}
                alt={product.title}
              />
            </div>

            <div className={styles.itemContent}>
              <div className={styles.itemHeader}>
                <div>
                  <span className={styles.category}>{product.category}</span>
                  <h2 className={styles.itemTitle}>{product.title}</h2>
                </div>
                <button
                  type="button"
                  className={styles.removeButton}
                  onClick={() => dispatch(removeFromCart(product.id))}
                >
                  Удалить
                </button>
              </div>

              <div className={styles.itemFooter}>
                <QuantityControl
                  value={quantity}
                  onDecrease={() =>
                    dispatch(
                      updateQuantity({
                        id: product.id,
                        quantity: quantity - 1,
                      }),
                    )
                  }
                  onIncrease={() =>
                    dispatch(
                      updateQuantity({
                        id: product.id,
                        quantity: quantity + 1,
                      }),
                    )
                  }
                  onChange={(nextValue) =>
                    dispatch(
                      updateQuantity({
                        id: product.id,
                        quantity: Number.isNaN(nextValue)
                          ? quantity
                          : nextValue,
                      }),
                    )
                  }
                />

                <div className={styles.prices}>
                  <span>{formatCurrency(product.price)} за шт.</span>
                  <strong>{formatCurrency(product.price * quantity)}</strong>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <aside className={styles.summary}>
        <span className={styles.eyebrow}>Итого</span>
        <div className={styles.summaryRow}>
          <span>Позиции</span>
          <strong>{cartCount}</strong>
        </div>
        <div className={styles.summaryRow}>
          <span>Сумма</span>
          <strong>{formatCurrency(cartTotal)}</strong>
        </div>
        <Link to="/checkout" className={styles.primaryButton}>
          Оформить заказ
        </Link>
        <Link to="/" className={styles.secondaryButton}>
          Продолжить покупки
        </Link>
      </aside>
    </section>
  );
}

export default CartPage;
