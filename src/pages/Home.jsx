import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <img
          src="https://picsum.photos/1200/400?education"
          alt="Hero headline"
          className={styles.heroImg}
        />
        <div className={styles.heroText}>
          <h1>Shaping the Future of Education in Africa</h1>
          <p>Insights, stories, and innovations transforming how we learn and teach.</p>
        </div>
      </section>

      {/* Main News Section */}
      <div className={styles.content}>
        <div className={styles.mainNews}>
          <article>
            <img src="https://picsum.photos/400/200?school" alt="news" />
            <h2>Smart Classrooms: The Rise of Digital Learning</h2>
            <p>
              Schools across Africa are adopting smart boards and projectors to
              transform learning experiences. Here’s how it’s shaping classrooms.
            </p>
          </article>

          <article>
            <img src="https://picsum.photos/400/200?students" alt="news" />
            <h2>Scholarship Opportunities Expand in 2025</h2>
            <p>
              More institutions are opening doors for students with new grants
              and scholarships, especially in STEM fields.
            </p>
          </article>

          <article>
            <img src="https://picsum.photos/400/200?library" alt="news" />
            <h2>Digital Libraries Changing the Way Students Learn</h2>
            <p>
              From Lagos to Nairobi, access to digital libraries is bridging the
              gap for learners with limited physical resources.
            </p>
          </article>
        </div>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <h3>Trending</h3>
          <ul>
            <li>📌 New Education Policies in Africa</li>
            <li>📌 Tech Tools for Remote Learning</li>
            <li>📌 Teacher Training & Certification</li>
            <li>📌 The Future of Online Exams</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}