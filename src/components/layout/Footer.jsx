import Container from "../ui/Container";

import styles from "./Footer.module.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container className={styles.container}>
        <div className={styles.brand}>
          <h2>Takma Coffee</h2>

          <p>
            Takma Kafana,
            Kahveyle Rahatla.
          </p>
        </div>

        <nav className={styles.nav}>
          <a href="#hero">Ana Sayfa</a>
          <a href="#about">Hakkımızda</a>
          <a href="#menu">Menü</a>
          <a href="#gallery">Galeri</a>
          <a href="#contact">İletişim</a>
        </nav>

        <div className={styles.contact}>
          <p>İzmir / Türkiye</p>
          <p>info@takmacoffee.com</p>
          <p>+90 (555) 123 45 67</p>
        </div>
      </Container>

      <div className={styles.bottom}>
        <p>© {currentYear} Takma Coffee. Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
}

export default Footer;