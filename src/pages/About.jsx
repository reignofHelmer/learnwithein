import styles from "./About.module.css";

export default function About() {
  return (
    <div className={styles.about}>
      <h1>About Us</h1>
      <p>
        Learnwithein is dedicated to providing the latest news, insights, and
        resources in education across Africa. We aim to bridge the gap between
        learners, educators, and institutions by sharing stories, highlighting
        opportunities, and connecting people with tools that enhance learning.
      </p>

      <h2>Our Mission</h2>
      <p>
        To empower students, educators, and organizations with knowledge and
        resources that shape the future of education.
      </p>

      <h2>Our Vision</h2>
      <p>
        To be the leading education news and resource hub in Africa, promoting
        innovation, access, and growth in learning.
      </p>
    </div>
  );
}