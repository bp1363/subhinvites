import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <h1>
          Designing your story
          <br />
          & Memory in Motion
        </h1>

        <p>
          Discover our stunning collection of digital invitation cards
          perfect for weddings, birthdays, anniversaries and more.
        </p>

        <button className={styles.whatsappBtn}>
          Order Now on WhatsApp
        </button>
      </div>

      <div className={styles.right}>
        <div className={styles.mobileMockup}>
          Invitation Preview
        </div>
      </div>
    </section>
  );
};

export default Hero;