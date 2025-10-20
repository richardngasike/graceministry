'use client';
import { useState, useEffect } from 'react';
import './hero.css';

export default function Hero() {
  const messages = [
    { heading: "The Grace Ministry", subtitle: "Love made perfect" },
    { heading: "Philippians 4:13", subtitle: "I can do all things through Christ who strengthens me." },
    { heading: "Mark 16:15", subtitle: "Go into all the world and preach the gospel to all creation." }
  ];

  const [currentMessage, setCurrentMessage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <section className="hero">
      <img src="/michael2.jpg" alt="Pastor Michael Muiruri" className="hero-image" />
      <div className="hero-text">
        <h1 className="slide-in">{messages[currentMessage].heading}</h1>
        <p className="slide-in">{messages[currentMessage].subtitle}</p>
        <p className="pastor-name">Sir. Michael Muiruri</p>
      </div>
    </section>
  );
}