"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  const cards = [
    {
      href: "/landlords",
      title: "Landlords Form",
      desc: "See all landlord submissions and manage data efficiently.",
      color: "bg-gradient-to-r from-green-400 to-green-600",
    },
    {
      href: "/organizations",
      title: "Organizations Form",
      desc: "Track every organization registration with ease.",
      color: "bg-gradient-to-r from-blue-400 to-blue-600",
    },
    {
      href: "/contact",
      title: "Contact Form",
      desc: "Respond to inquiries and strengthen relationships.",
      color: "bg-gradient-to-r from-purple-400 to-purple-600",
    },
  ];

  return (
    <div className="ml-72 p-6 min-h-screen bg-gray-50">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
          Welcome to Polegrid
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Powering collaboration, boosting team spirit, and driving results. Our
          dashboard keeps your team aligned and your projects moving forward.
        </p>
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-6 inline-block px-6 py-3 bg-green-700 text-white rounded-lg font-semibold cursor-pointer shadow-lg hover:scale-105"
        >
          🚀 Let's Go Team!
        </motion.div>
      </motion.div>

      {/* Quick Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <motion.div
            key={card.href}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href={card.href}
              className={`${card.color} p-6 rounded-xl shadow-xl text-white block transition-all`}
            >
              <h2 className="text-2xl font-bold mb-2">{card.title}</h2>
              <p className="text-sm opacity-90">{card.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Team Spirit Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.7 }}
        className="mt-16 p-8 bg-white rounded-2xl shadow-lg text-center"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Together, We Achieve More
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-6">
          Polegrid empowers every team member to contribute their best, celebrate
          wins, and collaborate seamlessly. Our platform fosters unity, 
          innovation, and excitement every day.
        </p>
        <motion.div
          animate={{ x: [-10, 10, -10] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="inline-block px-6 py-3 bg-green-600 text-white rounded-full font-semibold shadow-lg hover:bg-green-700 cursor-pointer"
        >
          🎉 Join the Energy!
        </motion.div>
      </motion.div>

      {/* Footer Motivational Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="mt-16 p-6 bg-gradient-to-r from-green-400 via-blue-400 to-purple-500 rounded-2xl text-white text-center shadow-lg"
      >
        <h3 className="text-2xl font-bold mb-2">
          Polegrid – Uniting Teams, Inspiring Action
        </h3>
        <p className="opacity-90">
          Every click, every form, every project matters. Let's make work
          exciting together!
        </p>
      </motion.div>
    </div>
  );
}
