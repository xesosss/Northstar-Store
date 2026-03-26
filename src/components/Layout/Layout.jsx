import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { selectCartCount } from '../../features/cart/cartSlice';
import styles from './Layout.module.css';

function Layout() {
  const cartCount = useSelector(selectCartCount);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.chrome}>
        <header className={styles.header}>
          <div className={styles.brandBlock}>
            <NavLink to="/" className={styles.logo}>
              Northstar Store
            </NavLink>
            <span className={styles.tagline}>
              Витрина для умных покупок без лишнего шума
            </span>
          </div>

          <nav className={styles.nav}>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              Каталог
            </NavLink>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              Корзина
              <span className={styles.cartBadge}>{cartCount}</span>
            </NavLink>
            <NavLink
              to="/checkout"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              Оформление
            </NavLink>
          </nav>
        </header>

        <main className={styles.main}>
          <Outlet />
        </main>

        <footer className={styles.footer}>
          <span>Каталог работает на данных FakeStore API.</span>
          <span>Корзина сохраняется в localStorage и переживает перезагрузку.</span>
        </footer>
      </div>
    </div>
  );
}

export default Layout;
