import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="home">

      <Navbar />

      <section className="hero">

        <div className="hero-content">
          <span className="hero-label">
            THE ART OF SLOW COFFEE
          </span>

          <h1>
            A Moment
            <br />
            Worth <em>Savoring.</em>
          </h1>

          <p>
            Discover the art of exceptional coffee,
            <br />
            crafted for moments that matter.
          </p>

          <a href="/menu" className="hero-button">
            EXPLORE OUR MENU
            <span>↗</span>
          </a>
        </div>

        <div className="hero-bottom">
          <span>EST. 2026</span>
          <span>CRAFTED WITH PASSION</span>
          <span>BAHRAIN</span>
        </div>

      </section>

      <section className="philosophy" id="about">

  <div className="philosophy-label">
    <span></span>
    OUR PHILOSOPHY
    <span></span>
  </div>

  <h2>
    More Than Coffee.
    <br />
    <em>A Way of Life.</em>
  </h2>

  <p>
    At AVÉLOR, we believe that great coffee is more than
    a drink. It is a moment to pause, connect, and enjoy
    the beauty of the little things.
  </p>

  <a href="/story" className="philosophy-link">
    DISCOVER OUR STORY <span>↗</span>
  </a>

</section>

<section className="signature" id="menu">

  <div className="signature-heading">
    <span>CURATED WITH PASSION</span>
    <h2>Our <em>Signature</em> Collection</h2>
    <p>
      A selection of exceptional creations,
      crafted to make every moment unforgettable.
    </p>
  </div>

  <div className="signature-grid">

    <div className="signature-card">
      <div className="signature-image signature-one"></div>
      <div className="signature-info">
        <span>01 — ESPRESSO</span>
        <h3>Golden Espresso</h3>
        <p>Rich, bold, and beautifully balanced.</p>
      </div>
    </div>

    <div className="signature-card">
      <div className="signature-image signature-two"></div>
      <div className="signature-info">
        <span>02 — LATTE</span>
        <h3>Velvet Latte</h3>
        <p>Silky milk meets our signature espresso.</p>
      </div>
    </div>

    <div className="signature-card">
      <div className="signature-image signature-three"></div>
      <div className="signature-info">
        <span>03 — ICED COFFEE</span>
        <h3>Midnight Cold Brew</h3>
        <p>Slow brewed for a smooth, refreshing finish.</p>
      </div>
    </div>

  </div>

  <a href="/menu" className="signature-button">
    VIEW FULL MENU <span>↗</span>
  </a>

</section>

<section className="experience" id="experience">

  <div className="experience-image">
    <div className="experience-image-overlay"></div>
  </div>

  <div className="experience-content">

    <span className="experience-label">
      THE AVÉLOR EXPERIENCE
    </span>

    <h2>
      Where Every
      <br />
      Moment Becomes
      <br />
      <em>Special.</em>
    </h2>

    <p>
      Step into a world where exceptional coffee,
      elegant surroundings, and meaningful moments
      come together.
    </p>

    <a href="/story" className="experience-button">
      DISCOVER OUR WORLD <span>↗</span>
    </a>

  </div>

</section>

<section className="visit" id="locations">

  <div className="visit-content">

    <span className="visit-label">
      YOUR MOMENT AWAITS
    </span>

    <h2>
      Find Us.
      <br />
      <em>Feel the Moment.</em>
    </h2>

    <p>
      Your next favorite coffee moment is closer than
      you think. Discover the world of AVÉLOR in Bahrain.
    </p>

    <a href="/locations" className="visit-button">
      EXPLORE OUR LOCATIONS <span>↗</span>
    </a>

  </div>

  <div className="visit-decoration">
    <span className="visit-number">94</span>
    <span className="visit-country">BAHRAIN</span>
    <span className="visit-line"></span>
    <span className="visit-caption">A PLACE TO SLOW DOWN</span>
  </div>

</section>


<Footer />
    
    </main>
  );
}