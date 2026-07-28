import styles from "./SectionTitle.module.css";

function SectionTitle({ title, subtitle }) {
  return (
    <div className={styles.sectionTitle}>
      {subtitle && (
        <span className={styles.subtitle}>
          {subtitle}
        </span>
      )}

      <h2 className={styles.heading}>
        {title}
      </h2>
    </div>
  );
}

export default SectionTitle;