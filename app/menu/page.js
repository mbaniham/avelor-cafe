import Navbar from "../components/Navbar";
import styles from "./menu.module.css";
import Footer from "../components/Footer";

export default function MenuPage() {
  return (
    <main className={styles.menuPage}>
      <Navbar />

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>THE ART OF COFFEE</span>

          <h1>
            Our <em>Menu</em>
          </h1>

          <p>
            Carefully crafted coffee, exceptional flavors,
            and moments worth slowing down for.
          </p>

          <span className={styles.heroLine}></span>
        </div>

        <div className={styles.categoryLinks}>
  <a href="#coffee">COFFEE</a>
  <a href="#hot-drinks">HOT DRINKS</a>
  <a href="#cold-drinks">COLD DRINKS</a>
  <a href="#tea">TEA SELECTION</a>
  <a href="#desserts">DESSERTS</a>
</div>
      </section>

      <section id="coffee" className={styles.collection}>
        <div className={styles.sectionHeading}>
          <span>DISCOVER OUR SELECTION</span>
          <h2>Signature <em>Collection</em></h2>
          <p>
            Every cup tells a story of craftsmanship, passion,
            and extraordinary taste.
          </p>
        </div>

        <div className={styles.menuGrid}>
          <article className={styles.menuCard}>
            <div className={styles.imageWrapper}>
              <img src="/espresso.jpg" alt="Espresso coffee" />
              <span className={styles.number}>01</span>
            </div>

            <div className={styles.cardContent}>
              <span className={styles.category}>PURE & INTENSE</span>
              <h3>Espresso</h3>
              <p>
                Rich, bold, and beautifully balanced.
                A timeless expression of coffee perfection.
              </p>
              <div className={styles.cardBottom}>
  <span>CLASSIC COFFEE</span>
  <span className={styles.price}>BHD 1.500</span>
</div>
            </div>
          </article>

          <article className={styles.menuCard}>
            <div className={styles.imageWrapper}>
              <img src="/latte.jpg" alt="Latte coffee" />
              <span className={styles.number}>02</span>
            </div>

            <div className={styles.cardContent}>
              <span className={styles.category}>SMOOTH & CREAMY</span>
              <h3>Signature Latte</h3>
              <p>
                Silky steamed milk meets carefully extracted
                espresso for a delicate, velvety finish.
              </p>
              <div className={styles.cardBottom}>
  <span>HOUSE FAVORITE</span>
  <span className={styles.price}>BHD 2.000</span>
</div>
            </div>
          </article>

          <article className={styles.menuCard}>
            <div className={styles.imageWrapper}>
              <img src="/cold-brew.jpg" alt="Cold brew coffee" />
              <span className={styles.number}>03</span>
            </div>

            <div className={styles.cardContent}>
              <span className={styles.category}>COOL & REFRESHING</span>
              <h3>Cold Brew</h3>
              <p>
                Slowly steeped for hours to create a naturally
                smooth coffee with a refreshing character.
              </p>
             <div className={styles.cardBottom}>
  <span>HOUSE FAVORITE</span>
  <span className={styles.price}>BHD 2.000</span>
</div>
            </div>
          </article>
        </div>
      </section>

      <section id="hot-drinks" className={styles.drinksSection}>
  <div className={styles.sectionHeading}>
    <span>WARM MOMENTS, BEAUTIFULLY CRAFTED</span>

    <h2>
      Hot <em>Drinks</em>
    </h2>

    <p>
      Comfort in every sip, prepared with carefully selected
      ingredients and a touch of craftsmanship.
    </p>
  </div>

  <div className={styles.drinksGrid}>
    <article className={styles.drinkCard}>
      <span className={styles.drinkNumber}>01</span>
      <span className={styles.drinkCategory}>RICH & VELVETY</span>

      <h3>Cappuccino</h3>

      <p>
        A perfect harmony of espresso, steamed milk,
        and a delicate layer of silky foam.
      </p>

      <span className={styles.price}>BHD 2.000</span>
    </article>

    <article className={styles.drinkCard}>
      <span className={styles.drinkNumber}>02</span>
      <span className={styles.drinkCategory}>SMOOTH & BOLD</span>

      <h3>Flat White</h3>

      <p>
        Intense espresso blended with velvety microfoam
        for a beautifully balanced taste.
      </p>

      <span className={styles.price}>BHD 2.200</span>
    </article>

    <article className={styles.drinkCard}>
      <span className={styles.drinkNumber}>03</span>
      <span className={styles.drinkCategory}>SWEET & INDULGENT</span>

      <h3>Hot Chocolate</h3>

      <p>
        A rich chocolate experience, finished with
        warm milk and a smooth, creamy texture.
      </p>

      <span className={styles.price}>BHD 2.300</span>
    </article>
  </div>
</section>

<section id="cold-drinks" className={styles.drinksSection}>
  <div className={styles.sectionHeading}>
    <span>REFRESH YOUR SENSES</span>

    <h2>
      Cold <em>Drinks</em>
    </h2>

    <p>
      A refreshing collection of chilled creations,
      crafted to bring a little luxury to every moment.
    </p>
  </div>

  <div className={styles.drinksGrid}>
    <article className={styles.drinkCard}>
      <span className={styles.drinkNumber}>01</span>
      <span className={styles.drinkCategory}>SMOOTH & REFRESHING</span>

      <h3>Iced Spanish Latte</h3>

      <p>
        Rich espresso blended with cold milk and
        a delicate touch of sweet condensed milk.
      </p>

      <span className={styles.price}>BHD 2.500</span>
    </article>

    <article className={styles.drinkCard}>
      <span className={styles.drinkNumber}>02</span>
      <span className={styles.drinkCategory}>FRESH & ENERGETIC</span>

      <h3>Iced Americano</h3>

      <p>
        Bold espresso poured over ice with chilled
        water for a crisp and refreshing finish.
      </p>

      <span className={styles.price}>BHD 1.800</span>
    </article>

    <article className={styles.drinkCard}>
      <span className={styles.drinkNumber}>03</span>
      <span className={styles.drinkCategory}>SWEET & CREAMY</span>

      <h3>Iced Caramel Latte</h3>

      <p>
        Smooth espresso, chilled milk, and
        delicate caramel notes over ice.
      </p>

      <span className={styles.price}>BHD 2.700</span>
    </article>
  </div>
</section>


<section id="tea" className={styles.drinksSection}>
  <div className={styles.sectionHeading}>
    <span>A MOMENT OF TRANQUILITY</span>

    <h2>
      Tea <em>Selection</em>
    </h2>

    <p>
      Delicate aromas and carefully selected leaves,
      bringing warmth and elegance to every cup.
    </p>
  </div>

  <div className={styles.drinksGrid}>
    <article className={styles.drinkCard}>
      <span className={styles.drinkNumber}>01</span>
      <span className={styles.drinkCategory}>FRESH & AROMATIC</span>

      <h3>Moroccan Mint Tea</h3>

      <p>
        Refreshing green tea infused with fresh mint
        for a beautifully fragrant experience.
      </p>

      <span className={styles.price}>BHD 1.800</span>
    </article>

    <article className={styles.drinkCard}>
      <span className={styles.drinkNumber}>02</span>
      <span className={styles.drinkCategory}>DELICATE & FLORAL</span>

      <h3>Chamomile Tea</h3>

      <p>
        A gentle herbal infusion with soft floral
        notes and a naturally delicate character.
      </p>

      <span className={styles.price}>BHD 1.700</span>
    </article>

    <article className={styles.drinkCard}>
      <span className={styles.drinkNumber}>03</span>
      <span className={styles.drinkCategory}>CLASSIC & REFINED</span>

      <h3>English Breakfast</h3>

      <p>
        A timeless black tea with a rich,
        full-bodied flavor and elegant finish.
      </p>

      <span className={styles.price}>BHD 1.500</span>
    </article>
  </div>
</section>

<section id="desserts" className={styles.dessertsSection}>
  <div className={styles.sectionHeading}>
    <span>A LITTLE SOMETHING SWEET</span>

    <h2>
      Sweet <em>Indulgence</em>
    </h2>

    <p>
      Thoughtfully crafted desserts, made to turn
      every coffee moment into something special.
    </p>
  </div>

  <div className={styles.drinksGrid}>
    <article className={styles.drinkCard}>
      <span className={styles.drinkNumber}>01</span>
      <span className={styles.drinkCategory}>RICH & ELEGANT</span>

      <h3>Chocolate Fondant</h3>

      <p>
        A delicate chocolate cake with a warm,
        molten center and an indulgent finish.
      </p>

      <span className={styles.price}>BHD 3.500</span>
    </article>

    <article className={styles.drinkCard}>
      <span className={styles.drinkNumber}>02</span>
      <span className={styles.drinkCategory}>LIGHT & CREAMY</span>

      <h3>Classic Cheesecake</h3>

      <p>
        A smooth and creamy cheesecake resting
        on a delicate buttery biscuit base.
      </p>

      <span className={styles.price}>BHD 3.000</span>
    </article>

    <article className={styles.drinkCard}>
      <span className={styles.drinkNumber}>03</span>
      <span className={styles.drinkCategory}>DELICATE & SWEET</span>

      <h3>French Macarons</h3>

      <p>
        Elegant almond treats with a crisp shell
        and a soft, flavorful filling.
      </p>

      <span className={styles.price}>BHD 2.800</span>
    </article>
  </div>
</section>

<section className={styles.menuClosing}>
  <span>THE AVÉLOR EXPERIENCE</span>

  <h2>
    Every Moment Deserves
    <br />
    Something <em>Exceptional.</em>
  </h2>

  <p>
    More than coffee, a moment to pause,
    indulge, and enjoy the extraordinary.
  </p>

  <a href="/contact">
    DISCOVER AVÉLOR <span>↗</span>
  </a>
</section>

            <section className={styles.beyond}>
        <div className={styles.beyondImage}>
          <img src="/cold-brew.jpg" alt="AVÉLOR cold brew" />
        </div>

        <div className={styles.beyondContent}>
          <span>ANOTHER WAY TO EXPERIENCE COFFEE</span>

          <h2>
            Beyond <em>Coffee</em>
          </h2>

          <p>
            Discover a refreshing collection crafted for
            those who appreciate the finer details.
            From chilled favorites to delicate flavors,
            every creation is an invitation to indulge.
          </p>

          <div className={styles.beyondLine}></div>

          <a href="/contact">
            EXPERIENCE AVÉLOR <span>↗</span>
          </a>
        </div>
      </section>


      <Footer />

    </main>
  );
}