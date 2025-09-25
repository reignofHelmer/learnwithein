import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import News from "./pages/News";
import Shopping from "./pages/Shopping";
import About from "./pages/About";
import Contact from "./pages/Contact";
import styles from "./App.module.css";

export default function App() {
  return (
    <Router>
      <div className={styles.app}>
        <nav className={styles.navbar}>
          <div className={styles.logo}>learnwithein</div>
          <ul className={styles.navLinks}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/news">News/Blog</Link></li>
            <li><Link to="/shopping">Shopping</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<News />} />
          <Route path="/shopping" element={<Shopping />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}