import React from "react";
import { FaStopwatch, FaAward, FaMapMarkerAlt, FaHeadphonesAlt } from "react-icons/fa";

const FeaturesSection = () => {
  const features = [
    { icon: <FaStopwatch />, title: "Instant Creation" },
    { icon: <FaAward />, title: "Perfect Quality" },
    { icon: <FaMapMarkerAlt />, title: "Tracking System" },
    { icon: <FaHeadphonesAlt />, title: "Premium Support" },
  ];


  return (
    <div className="bg-white py-16 px-4">
      <div
        initial="hidden"
        whileInView="visible"
      
        className="max-w-7xl mx-auto bg-[#4e3399] rounded-3xl px-8 py-14 flex flex-wrap justify-center gap-x-24 gap-y-16 shadow-xl"
      >
        {features.map((feature, index) => (
          <div
            key={index}
            whileHover="hover"
            className="flex flex-col items-center text-white w-40 cursor-default group"
          >
            <div
              className="text-5xl mb-4 text-white/90 transition duration-300 group-hover:text-white"
            >
              {feature.icon}
            </div>
            <span 
              className="mt-2 font-semibold text-sm text-center text-white/80 group-hover:text-white transition-colors"
            >
              {feature.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturesSection;
