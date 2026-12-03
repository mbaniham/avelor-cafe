import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./gallery.module.css";

const galleryItems = [
  {
    number: "01",
    category: "OUR COFFEE",
    title: "The Art of Espresso",
    image: "gallery-espresso.jpg",
    size: "large",
  },
  {
    number: "02",
    category: "SIGNATURE DRINKS",
    title: "Moments in Every Sip",
    image: "gallery-latte.jpg",
    size: "small",
  },
  {
    number: "03",
    category: "SWEET INDULGENCE",
    title: "A Touch of Sweetness",
    image: "gallery-dessert.jpg",
    size: "small",
  },
  {
    number: "04",
    category: "THE EXPERIENCE",
    title: "A Place to Slow Down",
    image: "gallery-interior.jpg",
    size: "large",
  },
  {
    number: "05",
    category: "COLD CREATIONS",
    title: "Refresh Your Moment",
    image: "gallery-coldbrew.jpg",
    size: "small",
  },
  {
    number: "06",
    category: "THE DETAILS",
    title: "Beauty in Every Detail",
    image: "gallery-details.jpg",
    size: "small",
  },
];

export default function GalleryPage() {
  return (
    <main className={styles.galleryPage}>
      <Navbar />

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span>THE WORLD OF AVÉLOR</span>

          <h1>
            Moments
            <br />
            <em>Captured.</em>
          </h1>

          <p>
            A collection of beautiful moments,
            exceptional creations, and the little
            details that make AVÉLOR extraordinary.
          </p>

          <a href="#gallery">
            EXPLORE THE GALLERY <span>↓</span>
          </a>
        </div>

        <div className={styles.heroBottom}>
          <span>AVÉLOR CAFÉ</span>
          <span>BEAUTY IN EVERY MOMENT</span>
        </div>
      </section>

      <section className={styles.gallerySection} id="gallery">
        <div className={styles.sectionHeading}>
          <span>A VISUAL JOURNEY</span>

          <h2>
            The AVÉLOR
            <br />
            <em>Collection.</em>
          </h2>

          <p>
            Discover our world through the art of coffee,
            elegant details, and unforgettable experiences.
          </p>
        </div>

        <div className={styles.galleryGrid}>
          {galleryItems.map((item) => (
            <article
              className={`${styles.galleryCard} ${styles[item.size]}`}
              key={item.number}
            >
              <div
                className={styles.galleryImage}
                style={{
                  backgroundImage: `linear-gradient(to top, rgba(20, 12, 8, 0.85), transparent 75%), url("/${item.image}")`,
                }}
              >
                <span className={styles.galleryNumber}>
                  {item.number}
                </span>

                <div className={styles.galleryInfo}>
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </div>

                <span className={styles.galleryArrow}>↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.closing}>
        <span>EVERY DETAIL TELLS A STORY</span>

        <h2>
          Beauty Is Found
          <br />
          in the <em>Little Things.</em>
        </h2>

        <a href="/story">
          DISCOVER OUR STORY <span>↗</span>
        </a>
      </section>

      <Footer />
    </main>
  );
}