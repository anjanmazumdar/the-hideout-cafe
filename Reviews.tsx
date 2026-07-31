"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Rahul Sharma",
    review:
      "Amazing ambience, delicious food and excellent service. One of my favourite cafés in Guwahati.",
  },
  {
    name: "Priya Das",
    review:
      "Loved the coffee and pasta. The atmosphere is cozy and perfect for spending time with friends.",
  },
  {
    name: "Amit Roy",
    review:
      "Beautiful interior, tasty food and reasonable prices. Highly recommended!",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          What Our Customers Say
        </motion.h2>

        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              className="review-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <h3>{review.name}</h3>
              <p>"{review.review}"</p>
              <div className="stars">★★★★★</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}