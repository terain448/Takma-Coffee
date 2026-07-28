import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Button from "../ui/Button";
import Container from "../ui/Container";

import styles from "./Navbar.module.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "" ;

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const menuVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: 30,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.35,
      },
    },
  };

  return (
    <>
      <header className={styles.navbar}>
        <Container className={styles.container}>
          <a href="#hero" className={styles.logo}>
            Takma Coffee
          </a>

          <nav className={styles.nav}>
            <motion.a
              href="#hero"
              variants={itemVariants}
              onClick={() => setIsOpen(false)}
            >
              Ana Sayfa
            </motion.a>

            <motion.a
              href="#about"
              variants={itemVariants}
              onClick={() => setIsOpen(false)}
            >
              Hakkımızda
            </motion.a>

            <motion.a
              href="#signature"
              variants={itemVariants}
              onClick={() => setIsOpen(false)}
            >
              Özel Lezzetler
            </motion.a>
            
            <motion.a
              href="#menu"
              variants={itemVariants}
              onClick={() => setIsOpen(false)}
            >
              Menü
            </motion.a>
            
            <motion.a
              href="#gallery"
              variants={itemVariants}
              onClick={() => setIsOpen(false)}
            >
              Galeri
            </motion.a>
            
            <motion.a
              href="#reviews"
              variants={itemVariants}
              onClick={() => setIsOpen(false)}
            >
              Yorumlar
            </motion.a>
            
            <motion.a
              href="#reservation"
              variants={itemVariants}
              onClick={() => setIsOpen(false)}
            >
              Rezervasyon
            </motion.a>

            <motion.a
              href="#contact"
              variants={itemVariants}
              onClick={() => setIsOpen(false)}
            >
              İletişim
            </motion.a>
          </nav>

          <div className={styles.actions}>
            <Button
              variant="primary"
              className={styles.menuButton}
              aria-label={isOpen ? "Menüyü Kapat" : "Menüyü Aç"}
              onClick={() => setIsOpen(true)}
            >
             <Menu size={22} />
            </Button>
          </div>
        </Container>


      </header>
        <AnimatePresence>
          {isOpen && (
            <> 
              <motion.div
              className={styles.overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0}}
              onClick={() => setIsOpen(false)}
              />

              <motion.div
                className={styles.mobileMenu}
                initial={{ x: "100%" }}
                animate={{ x: 0}}
                exit={{ x: "100%" }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 25,
                }}
                variants={menuVariants}
              >
                <div className={styles.mobileTop}>
                  <h2 className={styles.mobileLogo}>Takma Coffee</h2>

                  <button
                    className={styles.closeButton}
                    onClick={() => setIsOpen(false)}
                    aria-label="Menüyü Kapat"
                  >
                    <X size={24} />
                  </button>
                </div>

                  <div className={styles.mobileLinks}>
                    <motion.a
                      href="#hero"
                      variants={itemVariants}
                      onClick={() => setIsOpen(false)}
                    >
                      Ana Sayfa
                    </motion.a>

                    <motion.a
                      href="#about"
                      variants={itemVariants}
                      onClick={() => setIsOpen(false)}
                    >
                      Hakkımızda
                    </motion.a>

                    <motion.a
                      href="#signature"
                      variants={itemVariants}
                      onClick={() => setIsOpen(false)}
                    >
                      Özel Lezzetler
                    </motion.a>
                    
                    <motion.a
                      href="#menu"
                      variants={itemVariants}
                      onClick={() => setIsOpen(false)}
                    >
                      Menü
                    </motion.a>
                    
                    <motion.a
                      href="#gallery"
                      variants={itemVariants}
                      onClick={() => setIsOpen(false)}
                    >
                      Galeri
                    </motion.a>
                    
                    <motion.a
                      href="#reviews"
                      variants={itemVariants}
                      onClick={() => setIsOpen(false)}
                    >
                      Yorumlar
                    </motion.a>
                    
                    <motion.a
                      href="#reservation"
                      variants={itemVariants}
                      onClick={() => setIsOpen(false)}
                    >
                      Rezervasyon
                    </motion.a>

                    <motion.a
                      href="#contact"
                      variants={itemVariants}
                      onClick={() => setIsOpen(false)}
                    >
                      İletişim
                    </motion.a>
                  </div>

                  <Button
                    variant="primary"
                    className={styles.mobileCta}
                    onClick={() => {
                      setIsOpen(false);

                      document
                        .getElementById("reservation")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Rezervasyon Yap
                  </Button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
    </>
  );
}

export default Navbar;