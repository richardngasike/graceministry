import './footer.css';

     export default function Footer() {
       return (
         <footer className="footer">
           <div className="footer-content">
             <div className="footer-section about">
               <h3>About Grace Ministry</h3>
               <p>Grace Ministry is dedicated to spreading love and faith through community and worship. Join us in our mission: "Love made perfect."</p>
             </div>
             <div className="footer-section quick-links">
               <h3>Quick Links</h3>
               <ul>
                 <li><a href="/">Home</a></li>
                 <li><a href="/about">About</a></li>
                 <li><a href="/contact">Contact</a></li>
                 <li><a href="/donate">Donate</a></li>
               </ul>
             </div>
             <div className="footer-section contact">
               <h3>Contact Us</h3>
               <p>Email: info@graceministry.org</p>
               <p>Phone: +1 (555) 123-4567</p>
               <p>Address: 123 Faith Road, Grace City, GC 12345</p>
             </div>
             <div className="footer-section newsletter">
               <h3>Stay Connected</h3>
               <p>Subscribe to our newsletter for updates and inspiration.</p>
               <form className="newsletter-form">
                 <input type="email" placeholder="Enter your email" />
                 <button type="submit">Subscribe</button>
               </form>
             </div>
             <div className="footer-section social">
               <h3>Follow Us</h3>
               <div className="social-links">
                 <a href="https://facebook.com/graceministry" aria-label="Facebook">
                   <img src="/facebook.png" alt="Facebook" className="social-icon" />
                 </a>
                 <a href="https://twitter.com/graceministry" aria-label="Twitter">
                   <img src="/whatsapp.png" alt="Twitter" className="social-icon" />
                 </a>
                 <a href="https://instagram.com/graceministry" aria-label="Instagram">
                   <img src="/instagram.png" alt="Instagram" className="social-icon" />
                 </a>
                 <a href="https://youtube.com/graceministry" aria-label="YouTube">
                   <img src="/youtube.png" alt="YouTube" className="social-icon" />
                 </a>
               </div>
             </div>
             <div className="footer-bottom">
               <p>&copy; 2025 Grace Ministry. All rights reserved.</p>
               <p>Developed by GM Developers and Media Team</p>
             </div>
           </div>
         </footer>
       );
     }