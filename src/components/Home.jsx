import "../styles/home.css";
import Navbar from "./Navbar";

const Home = () => {
  return (
    <section className="hero-section">
      <Navbar />

      <div className="hero-content">
        <span className="hero-tag">Logistics & Supply Chain Solutions</span>

        <h1>
          Safest Logistics <br />
          Solutions Provider <br />
          With Integrity
        </h1>

        <p>
          We are a leading provider of logistics services with world-class
          infrastructure, technology, and customer support.
        </p>

        <button className="hero-btn">Explore More</button>
      </div>
    </section>
  );
};

export default Home;
