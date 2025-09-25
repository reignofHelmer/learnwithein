import styles from "./Shopping.module.css";

export default function Shopping() {
  return (
    <div className={styles.shopping}>
      <h1>Education Equipment Marketplace</h1>
      <p>Find trusted dealers for educational tools and technology.</p>

      <div className={styles.shopGrid}>
        <div className={styles.shopCard}>
          <img src="https://picsum.photos/200/150?smartboard" alt="Smart Board" />
          <h2>Smart Board Co.</h2>
          <p>Interactive smart boards for modern classrooms.</p>
          <p>Price: $1,200 - $2,500</p>
          <p>Contact: sales@smartboardco.com</p>
        </div>

        <div className={styles.shopCard}>
          <img src="https://picsum.photos/200/150?projector" alt="Projector" />
          <h2>Projector Hub</h2>
          <p>High-quality projectors for schools and training centers.</p>
          <p>Price: $500 - $1,500</p>
          <p>Contact: info@projectorhub.com</p>
        </div>

        <div className={styles.shopCard}>
          <img src="https://picsum.photos/200/150?software" alt="Edu Software" />
          <h2>EduSoft Ltd.</h2>
          <p>Learning management systems and e-learning software.</p>
          <p>Price: $100 - $500 per license</p>
          <p>Contact: support@edusoft.com</p>
        </div>
      </div>
    </div>
  );
}