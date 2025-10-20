import Hero from '../components/Hero';
import './home.css';

export default function Home() {
  return (
    <div className="home">
      <Hero />
      <section className="welcome">
        <h2>Welcome to Grace Ministry</h2>
        <p>Join us in our journey of faith, love, and community.</p>
      </section>
    </div>
  );
}