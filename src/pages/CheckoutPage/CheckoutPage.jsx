import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  clearCart,
  selectCartItems,
  selectCartTotal,
} from '../../features/cart/cartSlice';
import { formatCurrency } from '../../utils/formatters';
import styles from './CheckoutPage.module.css';

function validateForm(values) {
  const nextErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    nextErrors.name = 'Укажите имя не короче двух символов.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    nextErrors.email = 'Введите корректный email.';
  }

  if (!values.address.trim() || values.address.trim().length < 10) {
    nextErrors.address = 'Добавьте более подробный адрес доставки.';
  }

  return nextErrors;
}

function CheckoutPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    address: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedOrder, setSubmittedOrder] = useState(null);

  const handleChange = (field, value) => {
    setFormValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [field]: '',
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm(formValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedOrder({
      customer: formValues,
      total,
      items,
      number: `NS-${String(Date.now()).slice(-6)}`,
    });
    dispatch(clearCart());
    setFormValues({
      name: '',
      email: '',
      address: '',
    });
  };

  if (submittedOrder) {
    return (
      <section className={styles.successState}>
        <span className={styles.eyebrow}>Заказ оформлен</span>
        <h1>Спасибо, {submittedOrder.customer.name}!</h1>
        <p>
          Заказ <strong>{submittedOrder.number}</strong> принят. Подтверждение
          отправим на {submittedOrder.customer.email}.
        </p>

        <div className={styles.successCard}>
          <div className={styles.successRow}>
            <span>Адрес</span>
            <strong>{submittedOrder.customer.address}</strong>
          </div>
          <div className={styles.successRow}>
            <span>Товаров</span>
            <strong>{submittedOrder.items.length}</strong>
          </div>
          <div className={styles.successRow}>
            <span>Сумма</span>
            <strong>{formatCurrency(submittedOrder.total)}</strong>
          </div>
        </div>

        <Link to="/" className={styles.primaryButton}>
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className={styles.emptyState}>
        <span className={styles.eyebrow}>Checkout</span>
        <h1>Сначала нужно наполнить корзину</h1>
        <p>
          Как только добавите товары, здесь появится форма оформления заказа и
          итоговая сумма.
        </p>
        <Link to="/" className={styles.primaryButton}>
          Открыть каталог
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <form className={styles.formCard} onSubmit={handleSubmit} noValidate>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Оформление заказа</span>
          <h1>Контактные данные и адрес доставки</h1>
        </div>

        <label className={styles.field}>
          <span>Имя</span>
          <input
            type="text"
            value={formValues.name}
            onChange={(event) => handleChange('name', event.target.value)}
            placeholder="Например, Анна Иванова"
          />
          {errors.name ? <small>{errors.name}</small> : null}
        </label>

        <label className={styles.field}>
          <span>Email</span>
          <input
            type="email"
            value={formValues.email}
            onChange={(event) => handleChange('email', event.target.value)}
            placeholder="name@example.com"
          />
          {errors.email ? <small>{errors.email}</small> : null}
        </label>

        <label className={styles.field}>
          <span>Адрес</span>
          <textarea
            rows="4"
            value={formValues.address}
            onChange={(event) => handleChange('address', event.target.value)}
            placeholder="Город, улица, дом, квартира, комментарий для курьера"
          />
          {errors.address ? <small>{errors.address}</small> : null}
        </label>

        <button type="submit" className={styles.primaryButton}>
          Подтвердить заказ
        </button>
      </form>

      <aside className={styles.summaryCard}>
        <span className={styles.eyebrow}>Ваш заказ</span>
        <div className={styles.summaryList}>
          {items.map(({ product, quantity }) => (
            <div key={product.id} className={styles.summaryItem}>
              <span>{product.title}</span>
              <strong>
                {quantity} x {formatCurrency(product.price)}
              </strong>
            </div>
          ))}
        </div>

        <div className={styles.summaryTotal}>
          <span>Итого к оплате</span>
          <strong>{formatCurrency(total)}</strong>
        </div>
      </aside>
    </section>
  );
}

export default CheckoutPage;
