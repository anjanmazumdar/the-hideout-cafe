"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const menuItems = [
  {
    name: "Burger",
    image: "/images/food1.jpg",
    desc: "Juicy burgers made with fresh ingredients.",
  },
  {
    name: "Pasta",
    image: "/images/food2.jpg",
    desc: "Creamy and delicious pasta prepared fresh.",
  },
  {
    name: "Momos",
    image: "/images/food3.jpg",
    desc: "Steamed and fried momos served with spicy sauce.",
  },
  {
    name: "Coffee & Mocktails",
    image: "/images/food4.jpg",
    desc: "Refreshing beverages to brighten your day.",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Our Popular Menu
        </motion.h2>

        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <motion.div
              className="menu-card"
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Image
                src={item.image}
                alt={item.name}
                width={350}
                height={250}
              />

              <div className="menu-content">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
               </div>

        {/* Full Menu */}
        <div className="full-menu">
          <h2>🍽️ Full Menu</h2>

          <div className="menu-category">
            <h3>🍟 Starters</h3>
            <ul>
              <li><span>Classic Fries</span><span>₹180</span></li>
              <li><span>Budget Cheesy Fries</span><span>₹220</span></li>
              <li><span>Peri Peri Wedges</span><span>₹220</span></li>
              <li><span>Nachos with Cheese</span><span>₹240</span></li>
              <li><span>Sweet Chilli Potato</span><span>₹230</span></li>
            </ul>
          </div>

          <div className="menu-category">
            <h3>🥟 Momos</h3>
            <ul>
              <li><span>Veg Momos</span><span>₹180</span></li>
              <li><span>Chicken Momos</span><span>₹220</span></li>
              <li><span>Fried Chicken Momos</span><span>₹240</span></li>
              <li><span>Cheese Momos</span><span>₹250</span></li>
            </ul>
          </div>

          <div className="menu-category">
            <h3>🍝 Pasta</h3>
            <ul>
              <li><span>White Sauce Pasta</span><span>₹320</span></li>
              <li><span>Red Sauce Pasta</span><span>₹320</span></li>
              <li><span>Chicken Pasta</span><span>₹360</span></li>
            </ul>
          </div>

          <div className="menu-category">
            <h3>🍜 Rice & Noodles</h3>
            <ul>
              <li><span>Veg Fried Rice</span><span>₹220</span></li>
              <li><span>Egg Fried Rice</span><span>₹240</span></li>
              <li><span>Chicken Fried Rice</span><span>₹280</span></li>
              <li><span>Veg Hakka Noodles</span><span>₹220</span></li>
              <li><span>Chicken Hakka Noodles</span><span>₹290</span></li>
            </ul>
          </div>

          <div className="menu-category">
            <h3>🥤 Mocktails</h3>
            <ul>
              <li><span>Blue Lagoon</span><span>₹180</span></li>
              <li><span>Virgin Mojito</span><span>₹180</span></li>
              <li><span>Green Apple Mojito</span><span>₹190</span></li>
              <li><span>Watermelon Mojito</span><span>₹190</span></li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}