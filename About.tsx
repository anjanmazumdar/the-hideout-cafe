"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">

        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>About The HideOut Café</h2>

          <p>
            Welcome to <strong>The HideOut Café</strong>, a cozy destination in
            Guwahati where delicious food, handcrafted beverages, and a warm
            atmosphere come together to create memorable experiences.
          </p>

          <p>
            Whether you're catching up with friends, enjoying a family dinner,
            celebrating a special occasion, or simply looking for a peaceful
            place to relax, The HideOut Café offers the perfect setting.
          </p>

          <p>
            Our menu features a wide variety of pizzas, burgers, pasta, momos,
            noodles, fried rice, refreshing mocktails, premium coffee, desserts,
            and many more customer favourites—all prepared with quality
            ingredients and served with care.
          </p>

          <p>
            We believe every visit should feel special. From our welcoming
            ambience to our friendly service, we strive to make every guest feel
            at home.
          </p>

          <a href="#menu" className="about-btn">
           <div className="about-highlights">

  <div className="highlight-card">
    <h3>☕ Premium Coffee</h3>
    <p>Freshly brewed coffee crafted to perfection for every coffee lover.</p>
  </div>

  <div className="highlight-card">
    <h3>🍕 Delicious Food</h3>
    <p>Enjoy pizzas, burgers, pasta, momos, desserts, and many more favourites.</p>
  </div>

  <div className="highlight-card">
    <h3>🌿 Cozy Ambience</h3>
    <p>A relaxing space perfect for friends, family gatherings, and memorable moments.</p>
  </div>

</div>
            Explore Our Menu
          </a>
        </motion.div>

      </div>
    </section>
  );
}