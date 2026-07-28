import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";
import CoffeeCard from "../components/common/CoffeeCard";
import Button from "../components/ui/Button";

import menu from "../data/menu";

import styles from "./Signature.module.css";

function Signature() {
    return (
        <section id="signature" className={styles.signature}>
            <Container>
                <SectionTitle
                    subtitle="Favoriler"
                    title="Özel Lezzetler"
                />

                <div className={styles.grid}>
                    {menu.slice(0, 3).map((coffee) => (
                        <CoffeeCard
                            key={coffee.id}
                            image={coffee.image}
                            title={coffee.title}
                            description={coffee.description}
                            price={coffee.price}
                        />
                    ))}
                </div>
                <div className={styles.actions}>
                    <Button
                        variant="primary"
                        onClick={() =>
                            document
                            .getElementById("menu")
                            ?.scrollIntoView({ behavior: "smooth" })
                    }
                    >
                        Tüm Menüyü Gör
                    </Button>
                </div>
            </Container>
        </section>
    );
}

export default Signature;