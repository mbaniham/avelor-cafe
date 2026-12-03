import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerMain}>
        <div className={styles.footerBrand}>
          <a href="/" className={styles.logo}>
            AVÉLOR
          </a>

          <span>COFFEE HOUSE</span>

          <p>
            A refined coffee experience,
            created for moments worth remembering.
          </p>
        </div>

        <div className={styles.footerLinks}>
          <h3>EXPLORE</h3>
          <a href="/">Home</a>
          <a href="/story">Our Story</a>
          <a href="/menu">Our Menu</a>
          <a href="/locations">Locations</a>
          <a href="/gallery">Gallery</a>
        </div>

        <div className={styles.footerLinks}>
          <h3>GET IN TOUCH</h3>
          <a href="/contact">Contact Us</a>
          <a href="/contact">Reservations</a>
        </div>

        <div className={styles.footerVisit}>
          <h3>VISIT AVÉLOR</h3>
          <p>
            Discover your next favorite
            coffee moment.
          </p>

          <a href="/contact">
            GET IN TOUCH ↗
          </a>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <span>© 2026 AVÉLOR CAFÉ. ALL RIGHTS RESERVED.</span>
        <span>CRAFTED WITH ELEGANCE.</span>
      </div>
    </footer>
  );
}