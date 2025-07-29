// pages/404.js
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Custom404() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <>
      <Head>
        <title>404 - Page Not Found</title>
      </Head>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4"
      >
        <motion.div
          variants={itemVariants}
          className="text-center max-w-md mx-auto"
        >
          <motion.h1
            variants={itemVariants}
            className="text-9xl font-bold text-purple-600 mb-4"
            animate={{
              scale: [1, 1.05, 1],
              rotate: [0, -5, 5, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          >
            404
          </motion.h1>

          <motion.h2 variants={itemVariants} className="text-3xl font-semibold text-gray-800 mb-6">
            Page Not Found
          </motion.h2>

          <motion.p variants={itemVariants} className="text-lg text-gray-600 mb-8">
            We couldn&apos;t find what you were looking for.
          </motion.p>

          <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300 shadow-lg hover:shadow-xl"
            >
              Go Back Home
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
}