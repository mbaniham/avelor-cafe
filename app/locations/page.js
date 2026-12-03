import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./locations.module.css";

export default function LocationsPage() {
  return (
    <main className={styles.locationsPage}>
      <Navbar />

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span>FIND YOUR MOMENT</span>

          <h1>
            Our <em>Locations.</em>
          </h1>

          <p>
            Discover a place where exceptional coffee,
            beautiful surroundings, and meaningful
            moments come together.
          </p>

          <a href="#discover">
            DISCOVER AVÉLOR <span>↓</span>
          </a>
        </div>

        <div className={styles.heroBottom}>
          <span>AVÉLOR CAFÉ</span>
          <span>BAHRAIN</span>
        </div>
      </section>

      <section className={styles.discover} id="discover">
        <div className={styles.sectionHeading}>
          <span>YOUR PLACE TO SLOW DOWN</span>

          <h2>
            A Destination
            <br />
            <em>Worth Discovering.</em>
          </h2>

          <p>
            Every AVÉLOR experience begins with a simple
            idea: creating a beautiful space where every
            visit feels special.
          </p>
        </div>

        <div className={styles.locationCard}>
          <div className={styles.locationImage}>
            <span>AVÉLOR</span>
          </div>

          <div className={styles.locationInfo}>
            <span>01 — OUR DESTINATION</span>

            <h3>Bahrain</h3>

            <p>
              A new coffee experience is waiting to be
              discovered. Stay connected for our
              location announcement.
            </p>

            <a href="/contact">
              GET IN TOUCH <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className={styles.closing}>
        <span>THE AVÉLOR EXPERIENCE</span>

        <h2>
          Your Next Favorite
          <br />
          Moment <em>Awaits.</em>
        </h2>

        <a href="/contact">
          CONNECT WITH US <span>↗</span>
        </a>
      </section>

      <Footer />
    </main>
  );
}