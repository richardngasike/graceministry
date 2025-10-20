import './contact.css';

     export default function Contact() {
       return (
         <div className="contact">
           <section className="hero-section">
             <h1>Contact Grace Ministry</h1>
             <p>We'd love to hear from you! Connect with us to join our mission of spreading love and faith across Kenya and beyond.</p>
           </section>

           <section className="contact-details">
             <h2>Get in Touch</h2>
             <div className="contact-grid">
               <div className="contact-card">
                 <img src="/image1.jpg" alt="Tent of Testimonies Church" className="contact-image" />
                 <h3>Our Office</h3>
                 <p><strong>Address:</strong> Tent of Testimonies International Church, Faith Road, Nairobi, Kenya</p>
                 <p><strong>Email:</strong> <a href="mailto:info@graceministry.org">info@graceministry.org</a></p>
                 <p><strong>Phone:</strong> <a href="tel:+254718959781">+254 718 959781</a></p>
               </div>
               <div className="contact-card">
                 <img src="/image2.jpg" alt="Map of Kenya" className="contact-image" />
                 <h3>Our Location</h3>
                 <p>Based in Nairobi, Kenya, Grace Ministry is a proud part of Tent of Testimonies International Church, serving communities locally and globally.</p>
               </div>
             </div>
           </section>

           <section className="ministry-info">
             <h2>About Grace Ministry</h2>
             <div className="info-content">
               <div className="info-text">
                 <p>Grace Ministry, under the leadership of <strong>Sir Michael Muruiri</strong>, is a vibrant ministry of <strong>Tent of Testimonies International Church</strong> in Kenya, Africa. Guided by the wisdom of <strong>Bishop Fred Akama</strong>, our spiritual father and overseer, we are dedicated to spreading Christianity both locally and globally.</p>
                 <p>Our mission is to fulfill the Great Commission through physical outreach—community events, worship services, and missionary work—and digital ministry via platforms like <strong>Facebook, Instagram, WhatsApp, and Telegram</strong>. Join us in our journey to share "Love made perfect."</p>
               </div>
               <div className="info-image">
                 <img src="/choir.jpg" alt="Grace Ministry Outreach" />
               </div>
             </div>
           </section>

           <section className="contact-form-section">
             <h2>Send Us a Message</h2>
             <form className="contact-form">
               <div className="form-group">
                 <label htmlFor="name">Name</label>
                 <input type="text" id="name" placeholder="Your Name" required />
               </div>
               <div className="form-group">
                 <label htmlFor="email">Email</label>
                 <input type="email" id="email" placeholder="Your Email" required />
               </div>
               <div className="form-group">
                 <label htmlFor="message">Message</label>
                 <textarea id="message" placeholder="Your Message" rows="5" required></textarea>
               </div>
               <button type="submit" className="submit-button">Send Message</button>
             </form>
           </section>

           <section className="social-section">
             <h2>Connect Online</h2>
             <div className="social-links">
               <a href="https://facebook.com/graceministry" aria-label="Facebook">
                 <img src="/facebook.png" alt="Facebook" className="social-icon" />
               </a>
               <a href="https://instagram.com/graceministry" aria-label="Instagram">
                 <img src="/instagram.png" alt="Instagram" className="social-icon" />
               </a>
               <a href="https://wa.me/+254718959781" aria-label="WhatsApp">
                 <img src="/whatsapp.png" alt="WhatsApp" className="social-icon" />
               </a>
               <a href="https://t.me/graceministry" aria-label="Telegram">
                 <img src="/telegram.png" alt="Telegram" className="social-icon" />
               </a>
             </div>
           </section>

           <a href="https://wa.me/+254718959781" className="whatsapp-float" aria-label="Chat with us on WhatsApp">
             <img src="/whatsapp.png" alt="WhatsApp" className="whatsapp-icon" />
           </a>
         </div>
       );
     }