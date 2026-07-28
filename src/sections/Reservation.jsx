import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";
import ReservationForm from "../components/common/ReservationForm";


import styles from "./Reservation.module.css";

function Reservation() {
    return (
        <section
            id="reservation"
            className={styles.reservation}
        >
            <Container>
                <SectionTitle
                    subtitle="Rezervasyon"
                    title="Yerini Hemen Ayırt"
                />

                <ReservationForm />
            </Container>
        </section>
    );
}

export default Reservation;