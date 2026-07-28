import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";
import GalleryItem from "../components/common/GalleryItem";

import gallery from "../data/gallery";

import styles from "./Gallery.module.css";

function Gallery() {
    return (
        <section id="gallery" className={styles.gallery}>
            <Container>
                <SectionTitle
                    subtitle="Galeri"
                    title="Takma Coffee'den Kareler"
                />

                <div className={styles.grid}>
                    {gallery.map((item) => (
                        <GalleryItem
                            key={item.id}
                            image={item.image}
                            alt={item.alt}
                        />
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default Gallery;