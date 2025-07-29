'use client'; // if using in app router with client-side animations

import React from 'react';
import Image from 'next/image';
import styles from './WhyChooseUs.module.css';

const WhyChooseUs = () => {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-12 md:gap-24">
          {/* Image with bounce animation */}
          <div className="flex-shrink-0 max-w-[480px] w-full relative">
            <Image
              src="/images/about.webp"
              alt="Illustration of delivery"
              width={480}
              height={320}
              className={`w-full h-auto ${styles.bounce}`}
            />
            <div
              aria-hidden="true"
              className={`${styles.pulsePin} absolute`}
              style={{
                top: "70px",
                right: "110px",
                width: "40px",
                height: "40px",
                borderRadius: "9999px",
                backgroundColor: "rgba(103, 56, 202, 0.4)",
                pointerEvents: "none",
              }}
            />
          </div>

          {/* Text content with slide-fade animation */}
          <div className={`${styles.fadeSlideUp} max-w-xl w-full`} style={{ animationDelay: "0.5s" }}>
            <p className="text-purple-700 text-sm mb-2">About</p>
            <h2 className="font-extrabold text-3xl leading-tight mb-4">WHY CHOOSE US</h2>
            <p className="text-gray-600 text-base leading-relaxed">
              Choose us because we offer a hassle-free experience with our flat rate shipping labels. With straightforward pricing, transparent system for tracking, and flexibility for packages of all sizes, you can trust us to simplify your shipping process and provide a cost-effective solution without any hidden surprises.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
