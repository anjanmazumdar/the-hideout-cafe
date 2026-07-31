"use client";

import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Contact Us
        </motion.h2>

        <div className="contact-grid">

          <motion.div
            className="contact-card"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <FaMapMarkerAlt className="icon" />
            <h3>Address</h3>
            <p>VIP Road, Near Pratiksha Hospital, Hengerabari, Guwahati, Assam</p>
          </motion.div>

          <motion.div
            className="contact-card"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <FaPhoneAlt className="icon" />
            <h3>Phone</h3>
            <p>+91 8453707922</p>
          </motion.div>

          <motion.div
            className="contact-card"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <FaEnvelope className="icon" />
            <h3>Email</h3>
            <p>hideoutcafe@gmail.com</p>
          </motion.div>

          <motion.div
            className="contact-card"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <FaClock className="icon" />
            <h3>Opening Hours</h3>
            <p>11:00 AM – 10:30 PM</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}