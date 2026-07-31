"use client";

import { motion } from "framer-motion";

export default function Reservation() {
  return (
    <section id="reservation" className="reservation-section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Reserve Your Table NOW
        </motion.h2>

        <motion.form
          className="reservation-form"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="tel" placeholder="Phone Number" required />
          <input type="date" required />
          <input type="time" required />
          <input type="number" placeholder="Number of Guests" min="1" required />

          <textarea
            placeholder="Special Request (Optional)"
            rows={5}
          ></textarea>

          <button type="submit">Book Now</button>
        </motion.form>
      </div>
    </section>
  );
}