import styles from "./ReviewCard.module.css";

function ReviewCard({
  name,
  comment,
  rating,
}) {
  return (
    <article className={styles.reviewCard}>
      <div className={styles.rating}>
        {"★".repeat(rating)}
      </div>

      <p className={styles.comment}>
        "{comment}"
      </p>

      <h3 className={styles.name}>
        {name}
      </h3>
    </article>
  );
}

export default ReviewCard;