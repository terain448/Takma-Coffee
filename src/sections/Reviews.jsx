import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";
import ReviewCard from "../components/common/ReviewCard";

import reviews from "../data/reviews";

import styles from "./Reviews.module.css";

function Reviews() {
    return (
        <section id="reviews" className={styles.reviews}>
            <Container>
                <SectionTitle
                    subtitle="Yorumlar"
                    title="Misafirlerimiz Ne Diyor?"
                />

                <div className={styles.grid}>
                    {reviews.map((review) => (
                        <ReviewCard
                            key={review.id}
                            name={review.name}
                            comment={review.comment}
                            rating={review.rating}
                        />
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default Reviews;