import React from 'react';
import { motion } from "framer-motion";
import agentImg from '../../assets/agent-pending.png'
const BeARider = () => {
    return (
        <div>
            <section className="w-full bg-white py-10 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Be a Rider</h2>
          <p className="text-gray-600 mb-6">
            Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle.
            From personal packages to business shipments — we deliver on time, every time.
          </p>

          <form className="space-y-5">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input type="text" placeholder="Your Name"
                className="border rounded-md px-4 py-2 w-full" />

              <input type="text" placeholder="Your Age"
                className="border rounded-md px-4 py-2 w-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input type="email" placeholder="Your Email"
                className="border rounded-md px-4 py-2 w-full" />

              <select className="border rounded-md px-4 py-2 w-full">
                <option>Select your District</option>
                <option>Dhaka</option>
                <option>Chittagong</option>
                <option>Khulna</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input type="text" placeholder="NID No"
                className="border rounded-md px-4 py-2 w-full" />

              <input type="text" placeholder="Contact"
                className="border rounded-md px-4 py-2 w-full" />
            </div>

            <select className="border rounded-md px-4 py-2 w-full">
              <option>Select warehouse</option>
              <option>Dhaka Hub</option>
              <option>Sylhet Hub</option>
              <option>Rajshahi Hub</option>
            </select>

            <button className="w-full bg-green-400 py-3 rounded-md text-white font-semibold">
              Submit
            </button>
          </form>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img
            src={agentImg}
            alt="Rider Illustration"
            className="w-[80%] md:w-[90%]"
          />
        </motion.div>

      </div>
    </section>
        </div>
    );
};

export default BeARider;