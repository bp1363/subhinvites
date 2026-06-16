import { useState } from "react";
import styles from "./FAQ.module.css";

const faqData = [
  {
    question: "How do I place an order?",
    answer:
      "Browse invitations, choose a design and contact us through WhatsApp.",
  },
  {
    question: "Can I customize the invite personally?",
    answer:
      "Yes, all invitations can be customized according to your needs.",
  },
  {
    question: "What kind of templates do you offer?",
    answer:
      "Wedding, Birthday, Anniversary, Baby Shower and many more.",
  },
  {
    question: "What is the pricing for digital invites?",
    answer:
      "Pricing varies depending on customization and design type.",
  },
  {
    question: "Can I request a fully custom invitation?",
    answer:
      "Yes, we also provide fully custom invitation designs.",
  },
  {
    question:
      "Are your invites suitable for all religions and cultures?",
    answer:
      "Yes, our invitation collection supports all cultures and traditions.",
  },
];

const FAQ = () => {
  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className={styles.section}>
      <h2>FAQ</h2>

      <div className={styles.container}>
        {faqData.map((item, index) => (
          <div key={index} className={styles.item}>
            <button
              className={styles.question}
              onClick={() => toggle(index)}
            >
              {item.question}
            </button>

            {active === index && (
              <div className={styles.answer}>
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;