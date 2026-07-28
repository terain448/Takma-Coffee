import Button from "../ui/Button";

import styles from "./CoffeeCard.module.css"

function CoffeeCard({ image, title, description, price }) {
  return (
    <article className={styles.coffeeCard}>
      <div className={styles.image}>
        <img src={image} alt={title} />
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>

        <p className={styles.description}>
          {description}
        </p>

        <div className={styles.footer}>
          <span className={styles.price}>
            ₺{price}
          </span>

          <Button variant="primary">
            İncele
          </Button>
        </div>
      </div>
    </article>
  );
}

export default CoffeeCard;