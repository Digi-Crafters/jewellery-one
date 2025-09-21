"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Playfair_Display, Cormorant } from "next/font/google";
import Link from "next/link";

// Elegant serif font for headings
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

// Light serif font for body text
const cormorant = Cormorant({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const Hero = () => {
  // Define animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-gray-200 via-[#1F1E1E] to-black flex items-center justify-center overflow-hidden relative">
      {/* Mobile Layout: Full screen background with overlay content */}
      <div className="block md:hidden relative w-full h-screen">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1587947330318-88fcd9055420?q=80&w=1417&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Premium Collection"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-black/50 z-10"></div>
        </div>

        {/* Content overlay */}
        <div className="relative z-20 flex items-center justify-center h-full px-6 py-12">
          <div className="text-center max-w-sm">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ duration: 0.7, ease: [0.6, 0.05, 0.01, 0.9] }}
              className="mb-4"
            >
              <p
                className={`text-[#B29F7E] text-xl sm:text-2xl font-bold tracking-[0.2em] uppercase mb-4 ${cormorant.className}`}
              >
                Since 1896
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{
                duration: 0.7,
                ease: [0.6, 0.05, 0.01, 0.9],
                delay: 0.1,
              }}
              className="mb-8"
            >
              <p className="text-white/80 text-xs tracking-[0.15em] uppercase mb-4">
                Handcrafted Excellence
              </p>

              <h1
                className={`text-white mb-6 leading-[1.1] ${playfair.className}`}
                style={{
                  fontSize: "clamp(2.5rem, 8vw, 3.5rem)",
                  letterSpacing: "-0.02em",
                  fontWeight: 300,
                }}
              >
                Timeless
                <br />
                <span className="font-light text-[#D4B78F]">Elegance</span>
              </h1>

              <div className="w-16 h-[1px] bg-gradient-to-r from-[#D4B78F] to-transparent mb-6 mx-auto"></div>

              <p
                className={`text-gray-200 text-sm leading-relaxed mb-8 max-w-xs mx-auto ${cormorant.className}`}
                style={{ fontWeight: 300 }}
              >
                Exquisite pieces that transcend time, crafted with unparalleled
                precision and passion.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{
                duration: 0.7,
                ease: [0.6, 0.05, 0.01, 0.9],
                delay: 0.2,
              }}
            >
              <motion.button
                className="group px-8 py-3 text-xs font-light tracking-[0.15em] uppercase border border-[#D4B78F] text-[#D4B78F] transition-all duration-500 flex items-center gap-3 hover:gap-4 mx-auto"
                whileHover={{
                  boxShadow: "0 0 20px rgba(212, 183, 143, 0.3)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Link href={'#collection'}>Discover Collection</Link>
                <ArrowRight className="w-4 h-4 transition-transform duration-500" />
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Mobile badge */}
        <div className="absolute bottom-6 right-6 px-4 py-3 bg-black/80 backdrop-blur-sm border-t border-l border-[rgba(255,255,255,0.1)] z-30">
          <p
            className={`text-xs text-[#B29F7E] tracking-widest ${cormorant.className}`}
          >
            01 / DIAMONDS
          </p>
        </div>
      </div>

      {/* Desktop Layout: Side by side */}
      <div className="hidden md:flex w-full max-w-7xl items-center justify-between px-8 lg:px-12 xl:px-16">
        {/* Image Section */}
        <motion.div
          className="relative w-full md:w-[42%] lg:w-[40%] h-[35rem] lg:h-[40rem] xl:h-[45rem]"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="absolute top-[-10px] left-[-10px] w-[calc(100%+20px)] h-[calc(100%+20px)] border border-[rgba(255,255,255,0.1)] z-10"></div>
          <Image
            src="https://images.unsplash.com/photo-1587947330318-88fcd9055420?q=80&w=1417&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Premium Collection"
            fill
            className="object-cover shadow-2xl"
            sizes="(max-width: 1024px) 42vw, 40vw"
            priority
          />
          <div className="absolute bottom-[-30px] right-[-30px] px-6 py-4 bg-black/80 backdrop-blur-sm border-t border-l border-[rgba(255,255,255,0.1)] z-20">
            <p
              className={`text-xs text-[#B29F7E] tracking-widest ${cormorant.className}`}
            >
              01 / DIAMONDS
            </p>
          </div>
        </motion.div>

        {/* Text Content */}
        <div className="max-w-xl md:ml-16 lg:ml-20 xl:ml-24 text-left">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.7, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="mb-3"
          >
            <p
              className={`text-[#B29F7E] text-2xl lg:text-3xl font-bold tracking-[0.25em] uppercase mb-6 ${cormorant.className}`}
            >
              Since 1896
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{
              duration: 0.7,
              ease: [0.6, 0.05, 0.01, 0.9],
              delay: 0.1,
            }}
            className="mb-8"
          >
            <p className="text-white/70 text-sm tracking-[0.2em] uppercase mb-4">
              Handcrafted Excellence
            </p>

            <h1
              className={`text-white mb-6 leading-[1.1] ${playfair.className}`}
              style={{
                fontSize: "clamp(3rem, 4.5vw, 4.5rem)",
                letterSpacing: "-0.02em",
                fontWeight: 300,
              }}
            >
              Timeless
              <br />
              <span className="font-light text-[#D4B78F]">Elegance</span>
            </h1>

            <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4B78F] to-transparent mb-8"></div>

            <p
              className={`text-gray-300 text-base lg:text-lg leading-relaxed mb-10 max-w-md ${cormorant.className}`}
              style={{ fontWeight: 300 }}
            >
              Exquisite pieces that transcend time, crafted with unparalleled
              precision and passion. Each design tells a story of heritage and
              artistry.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{
              duration: 0.7,
              ease: [0.6, 0.05, 0.01, 0.9],
              delay: 0.2,
            }}
          >
            <motion.button
              className="group px-10 py-3.5 text-xs font-light tracking-[0.2em] uppercase border border-[#D4B78F] text-[#D4B78F] transition-all duration-500 flex items-center gap-3 hover:gap-5"
              whileHover={{
                boxShadow: "0 0 20px rgba(212, 183, 143, 0.2)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              <Link href={'#collection'}>Discover Collection</Link>
              <ArrowRight className="w-4 h-4 transition-transform duration-500" />
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Tablet Layout: Stacked but with better spacing */}
      <div className="hidden sm:block md:hidden w-full max-w-4xl px-8 py-12">
        <div className="flex flex-col items-center space-y-12">
          {/* Image Section */}
          <motion.div
            className="relative w-full max-w-lg h-[30rem]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="absolute top-[-10px] left-[-10px] w-[calc(100%+20px)] h-[calc(100%+20px)] border border-[rgba(255,255,255,0.1)] z-10"></div>
            <Image
              src="https://images.unsplash.com/photo-1587947330318-88fcd9055420?q=80&w=1417&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Premium Collection"
              fill
              className="object-cover shadow-2xl"
              sizes="100vw"
              priority
            />
            <div className="absolute bottom-[-30px] right-[-30px] px-6 py-4 bg-black/80 backdrop-blur-sm border-t border-l border-[rgba(255,255,255,0.1)] z-20">
              <p
                className={`text-xs text-[#B29F7E] tracking-widest ${cormorant.className}`}
              >
                01 / DIAMONDS
              </p>
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="max-w-2xl text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ duration: 0.7, ease: [0.6, 0.05, 0.01, 0.9] }}
              className="mb-3"
            >
              <p
                className={`text-[#B29F7E] text-2xl font-bold tracking-[0.25em] uppercase mb-6 ${cormorant.className}`}
              >
                Since 1896
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{
                duration: 0.7,
                ease: [0.6, 0.05, 0.01, 0.9],
                delay: 0.1,
              }}
              className="mb-8"
            >
              <p className="text-white/70 text-sm tracking-[0.2em] uppercase mb-4">
                Handcrafted Excellence
              </p>

              <h1
                className={`text-white mb-6 leading-[1.1] ${playfair.className}`}
                style={{
                  fontSize: "clamp(2.8rem, 6vw, 4rem)",
                  letterSpacing: "-0.02em",
                  fontWeight: 300,
                }}
              >
                Timeless
                <br />
                <span className="font-light text-[#D4B78F]">Elegance</span>
              </h1>

              <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4B78F] to-transparent mb-8 mx-auto"></div>

              <p
                className={`text-gray-300 text-base leading-relaxed mb-10 max-w-lg mx-auto ${cormorant.className}`}
                style={{ fontWeight: 300 }}
              >
                Exquisite pieces that transcend time, crafted with unparalleled
                precision and passion. Each design tells a story of heritage and
                artistry.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{
                duration: 0.7,
                ease: [0.6, 0.05, 0.01, 0.9],
                delay: 0.2,
              }}
            >
              <motion.button
                className="group px-10 py-3.5 text-xs font-light tracking-[0.2em] uppercase border border-[#D4B78F] text-[#D4B78F] transition-all duration-500 flex items-center gap-3 hover:gap-5 mx-auto"
                whileHover={{
                  boxShadow: "0 0 20px rgba(212, 183, 143, 0.2)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Link href={'#collection'}>Discover Collection</Link>
                <ArrowRight className="w-4 h-4 transition-transform duration-500" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;