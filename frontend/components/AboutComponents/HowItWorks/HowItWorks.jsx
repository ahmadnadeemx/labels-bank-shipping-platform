'use client';

import React from 'react';
import Image from 'next/image';
import { Inter } from 'next/font/google';
import { motion } from 'framer-motion';

const inter = Inter({ subsets: ['latin'] });

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 10,
    },
  },
};

const cardVariants = {
  hover: {
    y: -10,
    scale: 1.05,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 10,
    },
  },
};

const imageVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 10,
    },
  },
  hover: {
    rotate: [0, -5, 5, -5, 0],
    transition: {
      duration: 1,
      ease: 'easeInOut',
    },
  },
};

const HowItWorks = () => {
  const steps = [
    {
      title: 'Create Shipping Label',
      description:
        'You have the option to create shipping labels easily either by filling out a form or by uploading a CSV file.',
      img: '/images/step-1.webp',
    },
    {
      title: 'Download Shipping Label',
      description:
        'Subsequently, you can acquire the shipping label directly from your dashboard by clicking on download link.',
      img: '/images/step-2.webp',
    },
    {
      title: 'Ready to Ship',
      description:
        'Affix the label onto your parcel/Package so it can be shipped using specific courier service.',
      img: '/images/step-3.webp',
    },
  ];

  return (
    <motion.section
      className={`${inter.className} bg-white text-center px-4 `}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <motion.div
        className="mb-2 text-sm font-semibold text-purple-600"
        variants={itemVariants}
      >
        SIMPLE STEPS
      </motion.div>
      
      <motion.h2
        className="font-extrabold text-black text-3xl sm:text-4xl md:text-5xl mb-6"
        variants={itemVariants}
      >
        HOW IT WORKS
      </motion.h2>

      <motion.div
        className="mx-auto h-1.5 w-20 bg-purple-600 rounded-full mb-10"
        variants={itemVariants}
      />

      <motion.p
        className="text-gray-600 max-w-2xl mx-auto mt-3 text-base sm:text-lg leading-relaxed"
        variants={itemVariants}
      >
        Our operational approach involves procuring preferential-rate labels from
        prominent carriers, which we subsequently extend to our valued customers.
      </motion.p>

      <div className="mt-16 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4 sm:px-6">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            className="group"
            variants={itemVariants}
            whileHover="hover"
          >
            <motion.div
              className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col items-center border border-gray-100"
              variants={cardVariants}
            >
              <motion.div
                className="relative w-32 h-32 mb-6"
                variants={imageVariants}
              >
                <Image
                  src={step.img}
                  alt={step.title}
                  fill
                  className="object-contain rounded-lg"
                />
                <motion.div
                  className="absolute -bottom-3 -right-3 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md text-purple-600 font-bold text-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  {index + 1}
                </motion.div>
              </motion.div>
              
              <h3 className="font-bold text-black text-xl mb-3 group-hover:text-purple-600 transition-colors">
                {step.title}
              </h3>
              
              <p className="text-gray-600 mt-2 text-base leading-relaxed flex-grow">
                {step.description}
              </p>
              
              <motion.div
                className="mt-6 w-8 h-1 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                whileHover={{ width: 40 }}
              />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default HowItWorks;