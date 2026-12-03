import styles from "./story.module.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Story() {
  return (
    <main className={styles.storyPage}>
      <Navbar />
        

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span>THE STORY OF AVÉLOR</span>

          <h1>
            Every Cup
            <br />
            Has a <em>Story.</em>
          </h1>

          <p>
            More than a coffee house.
            A feeling, a philosophy, and a love
            for the art of exceptional coffee.
          </p>
        </div>

        <div className={styles.heroBottom}>
          <span>OUR BEGINNING</span>
          <span>EST. 2026 — BAHRAIN</span>
        </div>
      </section>

      <section className={styles.intro}>
        <span className={styles.label}>A LITTLE ABOUT US</span>

        <h2>
          Born From a Love
          <br />
          of <em>Beautiful Moments.</em>
        </h2>

        <p>
          AVÉLOR was created with a simple belief:
          coffee deserves to be experienced, not
          simply consumed. Every detail, every flavour,
          and every moment is thoughtfully crafted
          to make the ordinary feel extraordinary.
        </p>
      </section>

      <section className={styles.mission}>
        <div className={styles.missionContent}>
          <span className={styles.label}>OUR PHILOSOPHY</span>

          <h2>
            The Art of
            <br />
            <em>Slowing Down.</em>
          </h2>

          <p>
            In a world that never stops, we believe
            in making room for the little things.
            A perfectly crafted cup, a meaningful
            conversation, and a moment just for you.
          </p>
        </div>

        <div className={styles.missionDecoration}>
          <span>AVÉLOR</span>
          <small>A REFINED COFFEE EXPERIENCE</small>
        </div>
      </section>

      <section className={styles.values}>
        <span className={styles.label}>WHAT DEFINES US</span>

        <h2>
          Our <em>Values.</em>
        </h2>

        <div className={styles.valuesGrid}>
          <div>
            <span>01</span>
            <h3>Quality</h3>
            <p>Only the finest ingredients and carefully crafted coffee.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Elegance</h3>
            <p>Thoughtful details that turn every visit into an experience.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Connection</h3>
            <p>A welcoming space for conversations and meaningful moments.</p>
          </div>
        </div>
      </section>

       <Footer />

    </main>
  );
}