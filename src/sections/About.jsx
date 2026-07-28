import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle"
import Counter from "../components/common/Counter"

import statistics from "../data/statistics"

import styles from "./About.module.css";

function About() {
    return (
        <section id="about" className={styles.about}>
            <Container>
                <SectionTitle
                    subtitle="Hakkımızda"
                    title="Kahveyi Keyfe Dönüştürüyoruz"
                />

                <div className={styles.content}>
                    <div className={styles.image}></div>

                    <div className={styles.text}>
                        <p>
                            Takma Coffee'de her fincan yalnızca bir kahve değil,
                            özenle hazırlanan küçük bir deneyimdir. Taze çekilmiş
                            çekirdekler, kaliteli malzemeler ve samimi bir ortamla
                            misafirlerimize günün en keyifli molasını sunuyoruz.
                        </p>

                        <p>
                            İster arkadaşlarınla sohbet etmek ister tek başına
                            huzurlu bir mola vermek iste, seni sıcak atmosferimiz
                            ve özenle hazırlanan lezzetlerimizle bekliyoruz.
                        </p>
                    </div>
                </div>

                <div className={styles.statistics}>
                    {statistics.map((item) => (
                        <Counter
                            key={item.id}
                            end={item.value}
                            label={item.label}
                        />
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default About;