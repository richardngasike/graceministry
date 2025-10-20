'use client';
     import './donate.css';

     export default function Donate() {
       return (
         <div className="donate">
           <section className="hero-section">
             <h1>Support Grace Ministry</h1>
             <p>Your generous contributions help us spread the Gospel of love and faith across Kenya and beyond. Every donation brings hope to the sick, the poor, and those in need.</p>
           </section>

          

           <section className="about-donation">
             <h2>Grace Ministry: Transforming Lives</h2>
             <div className="donation-content">
               <div className="donation-text">
                 <p>As a ministry of <strong>Tent of Testimonies International Church</strong> in Kenya, Africa, Grace Ministry is led by <strong>Sir Michael Muruiri</strong>, chosen son of <strong>Bishop Fred Akama</strong>. Our mission is to spread Christianity locally and globally through physical outreach and digital platforms like Facebook, Instagram, WhatsApp, and Telegram.</p>
                 
                 <div className="donation-stats">
                   <div className="stat-item">
                     <h3>500+</h3>
                     <p>Families Fed Monthly</p>
                   </div>
                   <div className="stat-item">
                     <h3>200+</h3>
                     <p>Medical Visits Supported</p>
                   </div>
                   <div className="stat-item">
                     <h3>10,000+</h3>
                     <p>Online Followers Reached</p>
                   </div>
                   <div className="stat-item">
                     <h3>50+</h3>
                     <p>Community Programs Funded</p>
                   </div>
                 </div>
                 
                 <p>Your donation directly funds these life-changing initiatives, helping us fulfill the Great Commission and bring "Love made perfect" to those who need it most.</p>
               </div>
               <div className="donation-image">
                 <img src="/donation-impact.jpg" alt="Impact of Donations" />
               </div>
             </div>
           </section>

           <section className="donation-methods">
             <h2>Donation Methods</h2>
             <p className="methods-note">We currently accept donations through M-Pesa (Safaricom Till Number). International options coming soon.</p>
             
             <div className="methods-grid">
               <div className="method-card primary">
                 <h3>M-Pesa (Safaricom)</h3>
                 <div className="mpesa-info">
                   <p><strong>Till Number:</strong> 123456</p>
                   <p><strong>Account Name:</strong> Grace Ministry</p>
                   <p><strong>Instructions:</strong></p>
                   <ul>
                     <li>Go to M-Pesa menu on your phone</li>
                     <li>Select Lipa na M-Pesa</li>
                     <li>Choose Pay Bill</li>
                     <li>Enter Business No: 123456</li>
                     <li>Enter Amount</li>
                     <li>Enter your M-Pesa PIN</li>
                   </ul>
                 </div>
                 <button className="donate-button primary" onClick={() => alert('Please use M-Pesa Till Number 123456 to complete your donation. Thank you for your support!')}>
                   Donate via M-Pesa
                 </button>
               </div>
               
               <div className="method-card">
                 <h3>PayPal</h3>
                 <div className="method-info">
                   <p>International donations coming soon!</p>
                 </div>
                 <button className="donate-button secondary" onClick={() => alert('For now, please donate through M-Pesa Till Number 123456. PayPal option coming soon!')}>
                   Donate via PayPal
                 </button>
               </div>
               
               <div className="method-card">
                 <h3>Card Payment</h3>
                 <div className="method-info">
                   <p>Credit/Debit card donations coming soon!</p>
                 </div>
                 <button className="donate-button secondary" onClick={() => alert('For now, please donate through M-Pesa Till Number 123456. Card payment option coming soon!')}>
                   Donate via Card
                 </button>
               </div>
             </div>
           </section>

           <section className="donation-amounts">
             <h2>Suggested Donation Amounts</h2>
             <p>Choose an amount or enter your own</p>
             <div className="amount-buttons">
               <button className="amount-btn" onClick={() => alert('Please use M-Pesa Till Number 123456 to donate KES 500.')}>KES 500</button>
               <button className="amount-btn" onClick={() => alert('Please use M-Pesa Till Number 123456 to donate KES 1,000.')}>KES 1,000</button>
               <button className="amount-btn" onClick={() => alert('Please use M-Pesa Till Number 123456 to donate KES 2,500.')}>KES 2,500</button>
               <button className="amount-btn" onClick={() => alert('Please use M-Pesa Till Number 123456 to donate KES 5,000.')}>KES 5,000</button>
               <button className="amount-btn" onClick={() => alert('Please use M-Pesa Till Number 123456 to donate KES 10,000.')}>KES 10,000</button>
               <button className="amount-btn custom" onClick={() => alert('Please use M-Pesa Till Number 123456 to donate your custom amount.')}>Custom Amount</button>
             </div>
           </section>

           <section className="testimonials">
             <h2>What Donors Say</h2>
             <div className="testimonial-grid">
               <div className="testimonial-card">
                 <p>"Grace Ministry has been a blessing to my family. Your support helped us during our hardest times. God bless you!"</p>
                 <h4>- Mary W., Nairobi</h4>
               </div>
               <div className="testimonial-card">
                 <p>"The medical support for my child was life-changing. Thank you for being God's hands and feet in Kenya."</p>
                 <h4>- Joseph K., Mombasa</h4>
               </div>
               <div className="testimonial-card">
                 <p>"I've seen firsthand how your ministry transforms communities. Every donation counts!"</p>
                 <h4>- Sarah M., Kisumu</h4>
               </div>
             </div>
           </section>

           <section className="cta-section">
             <h2>Partner With Us</h2>
             <p>Join hands with Grace Ministry to make a lasting impact in Kenya and around the world.</p>
             <div className="cta-buttons">
               <button className="cta-button primary" onClick={() => alert('Please use M-Pesa Till Number 123456 to complete your donation. Thank you for your support!')}>
                 Donate Now
               </button>
               <a href="/contact" className="cta-button secondary">Learn More</a>
             </div>
           </section>
            <section className="impact-section">
             <h2>How Your Donation Makes a Difference</h2>
             <div className="impact-grid">
               <div className="impact-card">
                 <img src="/helping-sick.jpg" alt="Helping the Sick" className="impact-image" />
                 <h3>Helping the Sick</h3>
                 <p>Your support provides medical care, hospital visits, prayer support, and essential medications for those battling illness in our Kenyan communities.</p>
               </div>
               <div className="impact-card">
                 <img src="/feeding-poor.jpg" alt="Feeding the Poor" className="impact-image" />
                 <h3>Feeding the Poor</h3>
                 <p>We distribute food packages, organize feeding programs, and support vulnerable families to ensure no one goes hungry in the name of Christ.</p>
               </div>
               <div className="impact-card">
                 <img src="/community-outreach.jpg" alt="Community Outreach" className="impact-image" />
                 <h3>Community Outreach</h3>
                 <p>Funding youth programs, women's empowerment, children's education, and church planting initiatives that transform lives and communities.</p>
               </div>
               <div className="impact-card">
                 <img src="/global-mission.jpg" alt="Global Mission" className="impact-image" />
                 <h3>Global Mission</h3>
                 <p>Supporting missionary work, digital evangelism, and international outreach to spread the Gospel through online platforms and physical missions.</p>
               </div>
             </div>
           </section>
         </div>
       );
     }