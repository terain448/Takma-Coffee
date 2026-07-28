import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";

import styles from "./Contact.module.css";

function Contact() {
    return (
        <section id="contact" className={styles.contact}>
            <Container>
                <SectionTitle
                    subtitle="İletişim"
                    title="Bize Ulaşın"
                />

                <div className={styles.content}>
                    <div className={styles.info}>
                        <h3>Takma Coffee</h3>

                        <p>📍 İzmir / Türkiye</p>
                        <p>📞 +90 (555) 123 45 67</p>
                        <p>✉️ info@takmacoffee.com</p>
                    </div>

                    <div className={styles.map}>
                        Harita Alanı
                    </div>
                </div>
            </Container>
        </section>
    );
}

export default Contact;