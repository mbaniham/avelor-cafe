import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./contact.module.css";

export default function ContactPage() {
  return (
    <main className={styles.contactPage}>
      <Navbar />

      <section className={styles.hero}>
        <div>
          <span>WE WOULD LOVE TO HEAR FROM YOU</span>

          <h1>
            Let's Start
            <br />
            a <em>Conversation.</em>
          </h1>

          <p>
            Whether you have a question, a thought to share,
            or simply want to say hello, we're always happy
            to hear from you.
          </p>
        </div>

        <div className={styles.heroBottom}>
          <span>AVÉLOR CAFÉ</span>
          <span>BAHRAIN</span>
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.contactInfo}>
          <span>GET IN TOUCH</span>

          <h2>
            Every Great Moment
            <br />
            Starts with a <em>Hello.</em>
          </h2>

          <p>
            Have a question or want to know more about
            the AVÉLOR experience? Send us a message.
          </p>

          <div className={styles.infoItem}>
            <span>OUR LOCATION</span>
            <h3>Bahrain</h3>
          </div>

          <div className={styles.infoItem}>
            <span>FOLLOW THE EXPERIENCE</span>
            <h3>AVÉLOR COFFEE HOUSE</h3>
          </div>
        </div>

        <form className={styles.contactForm}>
          <span>YOUR MESSAGE</span>

          <h2>Let's Talk.</h2>

          <label htmlFor="name">YOUR NAME</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your name"
            required
          />

          <label htmlFor="email">EMAIL ADDRESS</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            required
          />

          <label htmlFor="subject">SUBJECT</label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="What is this about?"
            required
          />

          <label htmlFor="message">YOUR MESSAGE</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Write your message here..."
            required
          />

          <button type="submit">
            SEND YOUR MESSAGE <span>↗</span>
          </button>
        </form>
      </section>

      <section className={styles.closing}>
        <span>THE AVÉLOR EXPERIENCE</span>

        <h2>
          We Look Forward
          <br />
          to <em>Meeting You.</em>
        </h2>
      </section>

      <Footer />
    </main>
  );
}