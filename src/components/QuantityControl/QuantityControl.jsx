import styles from './QuantityControl.module.css';

function QuantityControl({ value, onDecrease, onIncrease, onChange }) {
  return (
    <div className={styles.control}>
      <button type="button" className={styles.button} onClick={onDecrease}>
        -
      </button>
      <input
        className={styles.input}
        type="number"
        min="1"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <button type="button" className={styles.button} onClick={onIncrease}>
        +
      </button>
    </div>
  );
}

export default QuantityControl;
