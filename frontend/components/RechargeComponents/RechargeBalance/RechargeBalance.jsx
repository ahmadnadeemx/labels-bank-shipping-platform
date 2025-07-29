'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaCheck } from 'react-icons/fa';
import { GiConcentrationOrb } from "react-icons/gi";

const RechargeBalance = () => {
  const plans = [
    {
      level: 'LEVEL 1 - BASIC',
      price: '$20.00',
      discount: '0%',
      getAmount: '$20.00',
      isGold: false,
      delay: 0.2
    },
    {
      level: 'LEVEL 2 - SILVER',
      price: '$50.00',
      discount: '2%',
      getAmount: '$51.00',
      isGold: false,
      delay: 0.3
    },
    {
      level: 'LEVEL 3 - GOLD',
      price: '$100.00',
      discount: '3%',
      getAmount: '$103.00',
      isGold: true,
      delay: 0.4
    },
    {
      level: 'LEVEL 4 - PLATINUM',
      price: '$150.00',
      discount: '4%',
      getAmount: '$156.00',
      isGold: false,
      delay: 0.5
    },
    {
      level: 'LEVEL 5 - DIAMOND',
      price: '$200.00',
      discount: '5%',
      getAmount: '$210.00',
      isGold: false,
      delay: 0.6
    },
    {
      level: 'LEVEL 6 - ULTIMATE',
      price: '$250.00',
      discount: '6%',
      getAmount: '$265.00',
      isGold: false,
      delay: 0.7
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: delay,
        duration: 0.6,
        ease: "easeOut"
      }
    }),
    hover: {
      y: -8,
      scale: 1.03,
      boxShadow: '0 12px 20px rgba(79, 70, 229, 0.3)',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 10
      }
    },
    goldHover: {
      y: -8,
      scale: 1.05,
      boxShadow: '0 12px 25px rgba(110, 84, 204, 0.7)',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 10
      }
    }
  };

  const buttonVariants = {
    hover: {
      boxShadow: '0 0 8px 2px rgba(79, 70, 229, 0.7)',
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const checkIconVariants = {
    hover: {
      scale: 1.3,
      rotate: 10,
      color: '#4f46e5',
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="container bg-white mx-auto px-4 ">
      <div className="text-center mb-8">
        {/* <motion.a 
          href="#" 
          className="text-[13px] text-[#3b2e7e] inline-block mb-1 hover:underline transition"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          Recharge Options
        </motion.a> */}
        <motion.h2 
          className="font-extrabold text-xl md:text-2xl lg:text-4xl leading-tight"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          RECHARGE YOUR BALANCE
        </motion.h2>
        <motion.p 
          className="text-sm md:text-md text-gray-700 mt-1 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          Discover the perfect solution for your shipping needs, and explore our range of recharge options to suit you best.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6  mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            className={`p-6 rounded-md ${plan.isGold ? 'bg-[#4e3399] text-white' : 'bg-[#f9f9f9] text-gray-900 '}`}
            custom={plan.delay}
            initial="hidden"
            animate="visible"
            whileHover={plan.isGold ? "goldHover" : "hover"}
            variants={cardVariants}
          >
            <h3 className="font-bold text-sm mb-2">{plan.level}</h3>
            <p className={`text-[26px] font-extrabold mb-4 ${plan.isGold ? '' : 'text-[#5a4ea1]'}`}>
              {plan.price}
            </p>
            <ul className="text-lg space-y-1 mb-4">
              <motion.li className="flex items-center gap-2 cursor-pointer" whileHover="hover">
                <motion.span variants={checkIconVariants}>
                  {plan.isGold ? (
                    <GiConcentrationOrb className="text-xs text-white" />
                  ) : (
                    <FaCheck className="text-xs text-[#5a4ea1]" />
                  )}
                </motion.span>
                We offer <strong>{plan.discount}</strong> discount.
              </motion.li>
              <motion.li className="flex items-center gap-2 cursor-pointer" whileHover="hover">
                <motion.span variants={checkIconVariants}>
                  {plan.isGold ? (
                    <GiConcentrationOrb className="text-xs text-white" />
                  ) : (
                    <FaCheck className="text-xs text-[#5a4ea1]" />
                  )}
                </motion.span>
                You get <strong>{plan.getAmount}</strong>
              </motion.li>
              <motion.li className="flex items-center gap-2 cursor-pointer" whileHover="hover">
                <motion.span variants={checkIconVariants}>
                  {plan.isGold ? (
                    <GiConcentrationOrb className="text-xs text-white" />
                  ) : (
                    <FaCheck className="text-xs text-[#5a4ea1]" />
                  )}
                </motion.span>
                No Additional Fees
              </motion.li>
              <motion.li className="flex items-center gap-2 cursor-pointer" whileHover="hover">
                <motion.span variants={checkIconVariants}>
                  {plan.isGold ? (
                    <GiConcentrationOrb className="text-xs text-white" />
                  ) : (
                    <FaCheck className="text-xs text-[#5a4ea1]" />
                  )}
                </motion.span>
                Premium Support
              </motion.li>
              <motion.li className="flex items-center gap-2 cursor-pointer" whileHover="hover">
                <motion.span variants={checkIconVariants}>
                  {plan.isGold ? (
                    <GiConcentrationOrb className="text-xs text-white" />
                  ) : (
                    <FaCheck className="text-xs text-[#5a4ea1]" />
                  )}
                </motion.span>
                Flat Rate Shipping Labels
              </motion.li>
            </ul>
            <motion.button 
              className={`text-md font-bold px-3 py-1 rounded-sm uppercase tracking-wider ${
                plan.isGold ? 'bg-white text-[#4e3399]' : 'bg-black text-white'
              }`}
              variants={buttonVariants}
              whileHover="hover"
            >
              Recharge
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default RechargeBalance;