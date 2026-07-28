import Button from "../components/ui/Button";
import Container from "../components/ui/Container";

import styles from "./Hero.module.css";

function Hero() {
    return (
        <section id="hero" className={styles.hero}>
            <Container className={styles.container}>
                <span className={styles.subtitle}>
                    Takma Coffee
                </span>

                <h1 className={styles.title}>
                    Takma Kafana,
                    <br />
                    İç Bi Kahve Rahatla.
                </h1>

                <p className={styles.description}>
                    Günün temposuna kısa bir mola ver.
                    Özenle hazırlanan kahveler ve sıcak atmosfer seni bekliyor.
                </p>

                <div className={styles.actions}>
                    <Button
                    variant="primary"
                    onClick={() =>
                        document
                            .getElementById("reservation")
                            ?.scrollIntoView({ behavior: "smooth"})
                    }
                    >
                        Rezervasyon Yap
                    </Button>

                    <Button
                    variant="secondary"
                    onClick={() =>
                       document
                        .getElementById("menu")
                        ?.scrollIntoView({ behavior: "smooth" }) 
                    }
                    >
                        Menüyü incele
                    </Button>
                </div>
            </Container>
        </section>
    )
};

export default Hero;