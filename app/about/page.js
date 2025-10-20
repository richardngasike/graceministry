import './about.css';

export default function About() {
  return (
    <div className="about">
      <section className="hero-section">
        <h1>About Grace Ministry</h1>
        <p>Grace Ministry is dedicated to spreading love and faith through community and worship. Join us in our mission: "Love made perfect."</p>
      </section>

      <section className="ministry-info">
        <div className="info-grid">
          <div className="info-card">
            <img src="/tot.png" alt="Tent of Testimonies International Church" className="info-image" />
            <h2>Our Roots</h2>
            <p>Grace Ministry is a vibrant ministry of Tent of Testimonies International Church, operating in the heart of Kenya, Africa. We are deeply rooted in the fertile soil of faith and community service.</p>
          </div>
          <div className="info-card">
            <img src="/nairobi.webp" alt="Kenya, Africa" className="info-image" />
            <h2>Our Location</h2>
            <p>Based in Kenya, East Africa, we serve our local community while reaching out globally. Our ministry thrives in the diverse cultural landscape of this beautiful nation.</p>
          </div>
          <div className="info-card">
            <img src="/world.webp" alt="Global Outreach" className="info-image" />
            <h2>Our Vision</h2>
            <p>We aim to spread Christianity both locally and internationally, building bridges of faith across continents through innovative online platforms and dedicated physical outreach programs.</p>
          </div>
        </div>
      </section>

      <section className="leadership-section">
        <h2>Our Leadership</h2>
        <div className="leadership-grid">
          <div className="leader-card">
            <img src="/michael3.jpg" alt="Sir Michael Muruiri" className="leader-image" />
            <div className="leader-info">
              <h3>Sir Michael Muruiri</h3>
              <p className="leader-title">Founder & Lead Pastor</p>
              <p className="leader-bio">Sir Michael Muruiri is the visionary leader of Grace Ministry, chosen and mentored by Bishop Fred Akama of Tent of Testimonies International Church. Under his guidance, Grace Ministry has grown into a beacon of hope and spiritual renewal, touching countless lives through passionate preaching and compassionate service.</p>
            </div>
          </div>
          <div className="leader-card">
            <img src="/fredakama3.jpg" alt="Bishop Fred Akama" className="leader-image" />
            <div className="leader-info">
              <h3>Bishop Fred Akama</h3>
              <p className="leader-title">Spiritual Father & Overseer</p>
              <p className="leader-bio">Bishop Fred Akama, the esteemed leader of Tent of Testimonies International Church, is the spiritual father and mentor to Sir Michael Muruiri. His wisdom, prophetic insight, and unwavering commitment to the Gospel have profoundly shaped the foundation and direction of Grace Ministry.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <h2>Our Mission & Outreach</h2>
        <div className="mission-content">
          <div className="mission-text">
            <h3>Spreading the Gospel Locally & Globally</h3>
            <p>Grace Ministry is committed to fulfilling the Great Commission through multifaceted outreach strategies. We believe in the power of the Gospel to transform lives, communities, and nations.</p>
            
            <div className="outreach-methods">
              <div className="method-item">
                <h4>Physical Outreach</h4>
                <p>Community events, church services, prayer meetings, and missionary work across Kenya and beyond. We host regular worship services, youth programs, and community development initiatives.</p>
              </div>
              <div className="method-item">
                <h4>Digital Ministry</h4>
                <p>Through our active presence on social media platforms including Facebook, Instagram, WhatsApp, and Telegram, we reach thousands worldwide with daily devotionals, live streaming services, and inspirational content.</p>
              </div>
            </div>
          </div>
          <div className="mission-image">
            <img src="/event.jpg" alt="Grace Ministry Outreach Event" />
          </div>
        </div>
      </section>

      <section className="values-section">
        <h2>Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">❤️</div>
            <h3>Love</h3>
            <p>Unconditional love for God and neighbor, demonstrated through compassionate service and genuine relationships.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">✝️</div>
            <h3>Faith</h3>
            <p>Unwavering trust in God's promises, bold proclamation of the Gospel, and living out our beliefs daily.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🌍</div>
            <h3>Mission</h3>
            <p>Passionate commitment to the Great Commission, reaching the lost and making disciples in Kenya and globally.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🤝</div>
            <h3>Community</h3>
            <p>Building strong, supportive fellowships that nurture spiritual growth and mutual encouragement.</p>
          </div>
        </div>
      </section>

      <section className="contact-call">
        <h2>Join Our Journey of Faith</h2>
        <p>Whether you're local to Kenya or joining us from across the globe, we invite you to be part of our growing family at Grace Ministry.</p>
        <div className="cta-buttons">
          <a href="https://wa.me/+254718959781" className="cta-button primary">Connect With Us</a>
          <a href="/donate" className="cta-button secondary">Support Our Mission</a>
        </div>
      </section>
    </div>
  );
}