"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  "/images/gallery4.jpg",
  "/images/gallery5.jpg",
  "/images/gallery6.jpg",
  "/images/gallery7.jpg",
  "/images/gallery8.jpg",
  "/images/gallery9.jpg",
  "/images/gallery10.jpg",
  "/images/gallery11.jpg",
  "/images/gallery12.jpg",
  "/images/gallery13.jpg",
  "/images/gallery14.jpg",
  "/images/gallery15.jpg",
  "/images/gallery16.jpg",
  "/images/gallery17.jpg",
  "/images/gallery18.jpg",
  "/images/gallery19.jpg",
  "/images/gallery20.jpg",
  "/images/gallery21.jpg",
  "/images/gallery22.jpg",
  "/images/gallery23.jpg",
  "/images/gallery24.jpg",
  "/images/gallery25.jpg",
  "/images/gallery26.jpg",
  "/images/gallery27.jpg",
  "/images/gallery28.jpg",
  "/images/gallery29.jpg",
  "/images/gallery30.jpg",
  "/images/gallery31.jpg",
  "/images/gallery32.jpg",
  "/images/gallery33.jpg",
  "/images/gallery34.jpg",
  "/images/gallery35.jpg",
  "/images/gallery36.jpg",
  "/images/gallery37.jpg",
  "/images/gallery38.jpg",
];

export default function Gallery() {
  const [visibleImages, setVisibleImages] = useState(12);

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Our Gallery
        </motion.h2>

        <div className="gallery-grid">
          {images.slice(0, visibleImages).map((img, index) => (
            <motion.div
              key={index}
              className="gallery-item"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.03 }}
              viewport={{ once: true }}
            >
              <Image
                src={img}
                alt={`Gallery ${index + 1}`}
                width={400}
                height={300}
                loading="lazy"
                sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
              />
            </motion.div>
          ))}
        </div>

        {visibleImages < images.length && (
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <button
              className="load-more-btn"
              onClick={() => setVisibleImages(visibleImages + 12)}
            >
              Load More Photos
            </button>
          </div>
        )}
      </div>
    </section>
  );
}