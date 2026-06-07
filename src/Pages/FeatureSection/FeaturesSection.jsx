import React from "react";
import { motion } from "framer-motion";

const features = [
  {
    id: 1,
    title: "Live Parcel Tracking",
    description:
      "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment’s journey and get instant status updates for complete peace of mind.",
    image: "https://img.icons8.com/nolan/64/order-shipped.png",
  },
  {
    id: 2,
    title: "100% Safe Delivery",
    description:
      "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
    image: "https://img.icons8.com/dotty/80/truck--v1.png",
  },
  {
    id: 3,
    title: "24/7 Call Center Support",
    description:
      "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
    image: "https://img.icons8.com/dotty/80/truck--v1.png",
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const FeaturesSection = () => {
  return (


  <div className="max-w-7xl mx-auto">
      <motion.div
      className="w-full px-6 lg:px-20 py-10 space-y-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ staggerChildren: 0.25 }}
    >
      {features.map((item) => (
        <motion.div
          key={item.id}
          variants={cardVariant}
          className="flex flex-col md:flex-row items-center gap-6 bg-white shadow-sm border rounded-xl p-6 md:p-10 hover:shadow-md transition-all"
          whileHover={{ scale: 1.02 }}
        >
          {/* Image */}
          <motion.div
            className="w-full md:w-1/3 flex justify-center"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-52 md:w-60 object-contain"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            className="w-full md:w-2/3 text-center md:text-left space-y-2 px-4"
          >
            <h2 className="font-semibold text-xl">{item.title}</h2>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {item.description}
            </p>
          </motion.div>
        </motion.div>
      ))}
    </motion.div>
  </div>
  );
};

export default FeaturesSection;
