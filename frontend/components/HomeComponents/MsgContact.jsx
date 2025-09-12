import React, { useState, useRef, useEffect } from "react";
import { FiSend } from "react-icons/fi";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

const MsgContact = ({ isContactPage = false }) => {
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);
  const phoneNumber = "923054474602";
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  // Reset animation when out of view and start when in view
  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [controls, inView]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSending(true);

    setTimeout(() => {
      const encodedMessage = encodeURIComponent(message);
      window.open(
        `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
        "_blank"
      );
      setIsSending(false);
      setMessage("");
    }, 1200);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (!isSending) {
        handleSubmit(e);
      }
    }
  };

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
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  const inputVariants = {
    rest: { scale: 1 },
    focus: { scale: 1.02, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" },
  };

  const buttonVariants = {
    rest: {
      scale: 1,
      background: "linear-gradient(to right, #8B5CF6, #A855F7)",
    },
    hover: {
      scale: 1.05,
      background: "linear-gradient(to right, #7C3AED, #9333EA)",
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 15,
      },
    },
    tap: {
      scale: 0.95,
      background: "linear-gradient(to right, #6D28D9, #7E22CE)",
    },
    sending: {
      background: [
        "linear-gradient(to right, #8B5CF6, #A855F7)",
        "linear-gradient(to right, #C084FC, #D946EF)",
        "linear-gradient(to right, #8B5CF6, #A855F7)",
      ],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  const sendIconVariants = {
    rest: { rotate: 0 },
    hover: { rotate: 20 },
    sending: {
      rotate: [0, 20, 0],
      transition: {
        duration: 0.8,
        repeat: Infinity,
      },
    },
  };

  return (
    <section className="py-20 sm:mt-5 bg-background text-foreground overflow-hidden relative">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl p-8 xl:p-12 shadow-lg relative overflow-hidden"
        >
          {/* Subtle animated gradient overlay */}
          <motion.div
            className="absolute inset-0 opacity-20 bg-gradient-to-r from-purple-600 to-purple-400"
            initial={{ backgroundPosition: "0% 50%" }}
            animate={
              inView
                ? {
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }
                : {}
            }
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          <div className="relative z-10">
            <motion.div
              variants={itemVariants}
              className="text-center max-w-3xl mx-auto"
            >
              <motion.h2
                className="font-heading text-4xl md:text-5xl text-white font-bold mb-4"
                variants={itemVariants}
              >
                Let's Connect
                <motion.span
                  className="inline-block ml-2"
                  animate={
                    inView
                      ? {
                          rotate: [0, 10, -10, 0],
                          y: [0, -5, 5, 0],
                        }
                      : {}
                  }
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatType: "loop",
                  }}
                >
                  👋
                </motion.span>
              </motion.h2>

              <motion.p
                className="text-white text-lg md:text-xl mb-10 mx-auto font-body leading-relaxed"
                variants={itemVariants}
              >
                Whether you have a question, feedback, or just want to say hello
                — we're here to help!
                <motion.span
                  className="inline-block ml-1"
                  animate={
                    inView
                      ? {
                          scale: [1, 1.2, 1],
                          rotate: [0, 10, 0],
                        }
                      : {}
                  }
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                >
                  💬
                </motion.span>
              </motion.p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="max-w-2xl mx-auto w-full"
            >
              <form onSubmit={handleSubmit}>
                <motion.div
                  className="relative"
                  variants={inputVariants}
                  animate={isFocused ? "focus" : "rest"}
                >
                  <motion.input
                    ref={inputRef}
                    type="text"
                    name="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="w-full py-3 sm:py-4 pl-6 pr-12 sm:pr-24 text-foreground bg-white placeholder:text-gray-400 font-body rounded-full shadow-sm transition-all duration-200 hover:shadow-md focus:ring-offset-purple-500 focus:ring-offset-2 focus:ring-2 focus:ring-white outline-none"
                    placeholder="Type your message here..."
                    required
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ type: "spring", stiffness: 300 }}
                  />

                  <div className="absolute right-1 top-1/2 -translate-y-1/2 hidden sm:block">
                    <motion.button
                      type="submit"
                      disabled={isSending}
                      className="flex items-center justify-center gap-2 w-24 h-10 sm:py-3 sm:px-6 text-sm font-semibold text-white rounded-full border border-transparent shadow-md focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-purple-500 relative overflow-hidden"
                      variants={buttonVariants}
                      initial="rest"
                      animate={isSending ? "sending" : "rest"}
                      whileHover="hover"
                      whileTap="tap"
                      style={{
                        background: "linear-gradient(to right, #8B5CF6, #A855F7)",
                      }}
                    >
                      <motion.div
                        className="flex items-center gap-2"
                        variants={sendIconVariants}
                        animate={isSending ? "sending" : "rest"}
                      >
                        <FiSend className="text-lg" />
                        <AnimatePresence mode="wait">
                          {!isSending && (
                            <motion.span
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: 10 }}
                              key="send-text"
                              className=""
                            >
                              Send
                            </motion.span>
                          )}
                        </AnimatePresence>
                        {isSending && (
                          <motion.span
                            key="sending-text"
                            className="whitespace-nowrap"
                          >
                            <AiOutlineLoading3Quarters className="text-lg animate-spin" />
                          </motion.span>
                        )}
                      </motion.div>
                    </motion.button>
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSending}
                    className="absolute right-1 top-1/2 -translate-y-1/2 sm:hidden flex items-center justify-center w-10 h-10 text-sm font-semibold text-white rounded-full border-transparent shadow-md focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-purple-500 border-white border-2"
                    variants={buttonVariants}
                    initial="rest"
                    whileHover="hover"
                    whileTap="tap"
                    style={{
                      background: "linear-gradient(to right, #8B5CF6, #A855F7)",
                    }}
                  >
                    <motion.div
                      animate={isSending ? "sending" : "rest"}
                      variants={sendIconVariants}
                    >
                      {isSending ? (
                        <AiOutlineLoading3Quarters className="text-lg animate-spin" />
                      ) : (
                        <FiSend className="text-lg" />
                      )}
                    </motion.div>
                  </motion.button>
                </motion.div>
              </form>

              <motion.p
                className="text-white text-sm mt-3 text-center font-body"
                variants={itemVariants}
              >
                {isSending ? (
                  <motion.span
                    animate={inView ? { opacity: [0.6, 1, 0.6] } : {}}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    Connecting to WhatsApp...
                  </motion.span>
                ) : (
                  <motion.span
                    animate={
                      inView
                        ? {
                            textShadow: [
                              "0 0 0px #fff",
                              "0 0 5px #fff",
                              "0 0 0px #fff",
                            ],
                          }
                        : {}
                    }
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    We respond instantly. ⚡
                  </motion.span>
                )}
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MsgContact;