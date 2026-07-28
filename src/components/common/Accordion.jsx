import { useState } from "react";
import { ChevronDown } from "lucide-react";

import styles from "./Accordion.module.css";

function Accordion({
  question,
  answer,
}) {
  const [isOpen, setIsOpen] =
    useState(false);

  function toggleAccordion() {
    setIsOpen((prev) => !prev);
  }

  return (
    <article className={styles.accordion}>
      <button
        type="button"
        className={styles.button}
        onClick={toggleAccordion}
      >
        <span>{question}</span>

        <ChevronDown
          size={20}
          className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`}
        />
      </button>

      {isOpen && (
        <div className={styles.content}>
          <p>{answer}</p>
        </div>
      )}
    </article>
  );
}

export default Accordion;