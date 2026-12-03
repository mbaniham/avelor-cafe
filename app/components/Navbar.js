import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <a href="/" className={styles.logo}>
        <span>AVÉLOR</span>
        <small>COFFEE HOUSE</small>
      </a>

      <div className={styles.navLinks}>
        <a href="/">HOME</a>
        <a href="/story">OUR STORY</a>
        <a href="/menu">MENU</a>
        <a href="/locations">LOCATIONS</a>
        <a href="/gallery">GALLERY</a>
      </div>

      <a href="/contact" className={styles.navButton}>
        <span>CONTACT US</span>
        <span className={styles.arrow}>↗</span>
      </a>
    </nav>
  );
}