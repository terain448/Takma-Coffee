import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";
import CoffeeCard from "../components/common/CoffeeCard";

import menu from "../data/menu";

import styles from "./Menu.module.css";

function Menu() {
    return (
        <section id="menu" className={styles.menu}>
            <Container>
                <SectionTitle
                    subtitle="Menü"
                    title="Kahve Çeşitlerimiz"
                />

                <div className={styles.grid}>
                    {menu.map((coffee) => (
                        <CoffeeCard
                            key={coffee.id}
                            image={coffee.image}
                            title={coffee.title}
                            description={coffee.description}
                            price={coffee.price}
                        />
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default Menu;