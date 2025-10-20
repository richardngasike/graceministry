import './testimonials.css';

export default function Testimonials() {
  const testimonials = [
    { name: "Sarah W.", text: "Grace Ministry changed my life..." },
    { name: "James K.", text: "The community here is amazing..." },
  ];

  return (
    <div className="testimonials">
      <h1>Testimonials</h1>
      <div className="testimonial-grid">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="testimonial-card">
            <p>"{testimonial.text}"</p>
            <h4>- {testimonial.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}