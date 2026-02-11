import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const services = [
  {
    title: "Booking Pick & Drop",
    desc: "From personal packages to business shipments — we deliver on time, every time.",
    icon: "📍🚚",
  },
  {
    title: "Cash On Delivery",
    desc: "From personal packages to business shipments — we deliver on time, every time.",
    icon: "💵🚚",
  },
  {
    title: "Delivery Hub",
    desc: "From personal packages to business shipments — we deliver on time, every time.",
    icon: "🏢🚚",
  },
  {
    title: "Booking SME & Corporate",
    desc: "From personal packages to business shipments — we deliver on time, every time.",
    icon: "🏛️🚚",
  },
];



const HowWorksPage = () => {
    return (
        <div>
            <div className="py-12 bg-gray-100 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 px-6 text-center">How it Works</h2>

      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {services.map((item, i) => (
          <SwiperSlide key={i}>
            <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-semibold text-lg text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
   
        </div>
    );
};

export default HowWorksPage;