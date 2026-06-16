import styles from "./Home.module.css";
import Navbar from "../../components/layout/Navbar/Navbar";
import Footer from "../../components/layout/Footer/Footer";

import Hero from "../../components/home/Hero/Hero";
import Categories from "../../components/home/Categories/Categories";
import WhyChooseUs from "../../components/home/WhyChooseUs/WhyChooseUs";
import FAQ from "../../components/home/FAQ/FAQ";

const Home = () => {
  return (
    <>
      <Navbar />

      <Hero />
      <section className={styles.introduction}>
        <h2>SubhInvites</h2>

        <p>
          SubhInvites offers amazing digital invitations that are custom-made
          and personalized for each occasion, culture, religion and language.
        </p>
      </section>

      <Categories />
      <section className={styles.languages}>
        <h2>We Offer Multiple Languages</h2>

        <div className={styles.languageGrid}>
          <span>English</span>
          <span>Hindi</span>
          <span>Punjabi</span>
          <span>Bengali</span>
          <span>Urdu</span>
          <span>Telugu</span>
          <span>Malayalam</span>
        </div>
      </section>
      <WhyChooseUs />

      <section className={styles.howWeWork}>
        <h2>How We Work</h2>

        <div className={styles.steps}>
          <div>
            <h3>Choose Your Invitation</h3>
            <p>Select your preferred design.</p>
          </div>

          <div>
            <h3>Provide Event Information</h3>
            <p>Share names, dates and venue details.</p>
          </div>

          <div>
            <h3>Receive Your Invitation</h3>
            <p>We customize and deliver it.</p>
          </div>
        </div>
      </section>
      <FAQ />

      <Footer />
    </>
  );
};

export default Home;
