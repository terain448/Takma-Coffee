import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";
import Accordion from "../components/common/Accordion";

import faq from "../data/faq";

import styles from "./FAQ.module.css";

function FAQ() {
    return (
        <section id="faq" className={styles.faq}>
            <Container>
                <SectionTitle
                    subtitle="SSS"
                    title="Sık Sorulan Sorular"
                />

                <div className={styles.list}>
                    {faq.map((item) => (
                        <Accordion
                         key={item.id}
                         question={item.question}
                         answer={item.answer}
                        />
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default FAQ;