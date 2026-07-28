import styles from "./GalleryItem.module.css";

function GalleryItem({ image, alt }) {
  return (
    <figure className={styles.galleryItem}>
      <img
        src={image}
        alt={alt}
        className={styles.image}
        loading="lazy"
      />
    </figure>
  );
}

export default GalleryItem;