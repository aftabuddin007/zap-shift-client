import React from 'react';
import  { useState } from "react";

const services = [
  {
    title: "Express & Standard Delivery",
    desc: "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
  },
  {
    title: "Nationwide Delivery",
    desc: "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
  },
  {
    title: "Fulfillment Solution",
    desc: "We offer customized service with inventory management support, online order processing, packaging, and after sales support.",
  },
  {
    title: "Cash on Home Delivery",
    desc: "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
  },
  {
    title: "Corporate Service / Contract In Logistics",
    desc: "Customized corporate services which includes warehouse and inventory management support.",
  },
  {
    title: "Parcel Return",
    desc: "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
  },
];



const Services = () => {
      const [activeIndex, setActiveIndex] = useState(1); // Default active card

    return (
        <div>
             <section className="bg-[#063b44] text-white py-16 px-6 rounded-3xl max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">Our Services</h2>
        <p className="max-w-2xl mx-auto text-gray-300 mt-2">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. 
          From personal packages to business shipments — we deliver on time, every time.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((item, index) => (
          <div
            key={index}
            onMouseEnter={() => setActiveIndex(index)}
            className={`p-6 rounded-2xl border shadow-md transition-all cursor-pointer 
              ${
                activeIndex === index
                  ? "bg-[#c8f07a] text-black"
                  : "bg-white text-black"
              }
            `}
          >
            {/* Icon Placeholder */}
            <div className="w-12 h-12 bg-gray-200 rounded-full mx-auto mb-4" />

            <h3 className="font-bold text-lg mb-2 text-center">
              {item.title}
            </h3>

            <p className="text-sm text-center text-gray-600 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section> 
        </div>
    );
};

export default Services;