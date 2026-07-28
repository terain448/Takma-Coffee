import CountUpModule from "react-countup";

import styles from "./Counter.module.css"

const CountUp = CountUpModule.default;

function Counter({ end, label }) {
  return (
    <div className={styles.counter}>
      <h3 className={styles.number}>
        <CountUp end={end} duration={2.5} />
      </h3>

      <p className={styles.label}>{label}</p>
    </div>
  );
}

export default Counter;