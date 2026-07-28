import Button from "../ui/Button";

import styles from "./ReservationForm.module.css";

function ReservationForm() {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form
      className={styles.reservationForm}
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        placeholder="Ad Soyad"
      />

      <input
        type="tel"
        placeholder="Telefon"
      />

      <input
        type="number"
        placeholder="Kişi Sayısı"
      />

      <input type="date" />

      <input type="time" />

      <Button
        type="submit"
        variant="primary"
        className={styles.submitButton}
      >
        Rezervasyon Yap
      </Button>
    </form>
  );
}

export default ReservationForm;