import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <div className={styles.contact}>
      <h1>Contact Us</h1>
      <p>We’d love to hear from you! Reach out to us using the form or details below.</p>

      <div className={styles.contactInfo}>
        <p><strong>Email:</strong> info@learnwithein.com</p>
        <p><strong>Phone:</strong> +234 800 123 4567</p>
        <p><strong>Address:</strong> 123 Education Lane, Lagos, Nigeria</p>
      </div>

      <form className={styles.contactForm}>
        <label>
          Name
          <input type="text" placeholder="Your Name" />
        </label>
        <label>
          Email
          <input type="email" placeholder="Your Email" />
        </label>
        <label>
          Message
          <textarea placeholder="Your Message"></textarea>
        </label>
        <button type="submit">Send</button>
      </form>
    </div>
  );
}