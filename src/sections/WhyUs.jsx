import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";

import styles from "./WhyUs.module.css";

function WhyUs() {
    return (
        <section id="why-us" className={styles.whyUs}>
            <Container>
                <SectionTitle
                    subtitle="Neden Biz?"
                    title="Takma Coffee Ayrıcalıkları"
                />

                <div className={styles.grid}>
                    <article className={styles.card}>
                        <h3>Kaliteli Kahve</h3>
                        <p>Taze çekilmiş premium kahve çekirdekleri.</p>
                    </article>

                    <article className={styles.card}>
                        <h3>Samimi Ortam</h3>
                        <p>Rahat ve keyifli vakit geçirebileceğin bir atmosfer.</p>
                    </article>

                    <article className={styles.card}>
                        <h3>Hızlı Servis</h3>
                        <p>Lezzetten ödün vermeden hızlı hizmet.</p>
                    </article>
                </div>
            </Container>
        </section>
    );
}

export default WhyUs;