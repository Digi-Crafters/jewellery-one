"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Playfair_Display, Cormorant } from "next/font/google";
import Link from "next/link";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const FeaturedCollection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const collections = [
    {
      id: 1,
      title: "Ethereal Radiance",
      subtitle: "Diamond Collection",
      description:
        "Masterfully cut diamonds that capture light in its purest form, each stone selected for exceptional clarity and brilliance.",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3",
      price: "From $2,850",
      category: "Diamonds",
      year: "2024",
    },
    {
      id: 2,
      title: "Gilded Dreams",
      subtitle: "Gold Artistry",
      description:
        "Handcrafted gold pieces that embody centuries of traditional techniques merged with contemporary design sensibilities.",
      image:
        "https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3",
      price: "From $1,420",
      category: "Gold",
      year: "2024",
    },
    {
      id: 3,
      title: "Ocean's Embrace",
      subtitle: "Pearl Heritage",
      description:
        "Lustrous pearls sourced from pristine waters, each piece celebrating the natural beauty of these oceanic treasures.",
      image:
        "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3",
      price: "From $3,200",
      category: "Pearls",
      year: "2024",
    },
    {
      id: 4,
      title: "Celestial Fire",
      subtitle: "Gemstone Symphony",
      description:
        "Rare gemstones that capture the essence of starlight, carefully curated for their exceptional color and origin.",
      image:
        "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3",
      price: "From $4,750",
      category: "Gemstones",
      year: "2024",
    },
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % collections.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, collections.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % collections.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + collections.length) % collections.length
    );
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0,
    }),
  };

  return (
    <section className="bg-black py-16 sm:py-20 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <div className="flex items-center justify-center gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8">
            <div className="h-[1px] w-8 sm:w-12 md:w-16 bg-gradient-to-r from-transparent to-[#D4B78F]"></div>
            <p
              className={`text-[#B29F7E] text-xs tracking-[0.2em] sm:tracking-[0.25em] md:tracking-[0.3em] uppercase ${cormorant.className}`}
            >
              Featured Collection
            </p>
            <div className="h-[1px] w-8 sm:w-12 md:w-16 bg-gradient-to-l from-transparent to-[#D4B78F]"></div>
          </div>

          <h2
            className={`text-white mb-4 sm:mb-6 ${playfair.className}`}
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              letterSpacing: "-0.02em",
              fontWeight: 300,
              lineHeight: 1.2,
            }}
          >
            Curated <span className="text-[#D4B78F]">Masterpieces</span>
          </h2>

          <p
            className={`text-gray-400 max-w-xl md:max-w-2xl mx-auto text-sm sm:text-base leading-relaxed px-4 sm:px-0 ${cormorant.className}`}
          >
            Each piece in our featured collection represents the pinnacle of
            craftsmanship, meticulously designed to embody timeless elegance and
            contemporary sophistication.
          </p>
        </motion.div>

        {/* Slider Container */}
        <div
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Mobile Layout (< 768px) */}
          <div className="block md:hidden">
            <div className="relative h-[500px] sm:h-[600px] overflow-hidden">
              <AnimatePresence mode="wait" custom={currentSlide}>
                <motion.div
                  key={currentSlide}
                  custom={currentSlide}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.3 },
                  }}
                  className="absolute inset-0"
                >
                  {/* Mobile Image with Overlay Content */}
                  <div className="relative w-full h-full">
                    <Image
                      src={collections[currentSlide].image}
                      alt={collections[currentSlide].title}
                      fill
                      className="object-cover"
                      sizes="100vw"
                    />

                    {/* Dark overlay for better text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>

                    {/* Content overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-20">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                      >
                        <div className="flex items-center gap-4 mb-3">
                          <p
                            className={`text-[#B29F7E] text-xs tracking-[0.2em] uppercase ${cormorant.className}`}
                          >
                            {collections[currentSlide].category}
                          </p>
                          <div className="h-[1px] w-8 bg-[#D4B78F]"></div>
                          <p
                            className={`text-white/60 text-xs ${cormorant.className}`}
                          >
                            {collections[currentSlide].year}
                          </p>
                        </div>

                        <p
                          className={`text-[#B29F7E] text-xs tracking-[0.2em] uppercase mb-3 ${cormorant.className}`}
                        >
                          {collections[currentSlide].subtitle}
                        </p>

                        <h3
                          className={`text-white mb-4 ${playfair.className}`}
                          style={{
                            fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                            letterSpacing: "-0.02em",
                            fontWeight: 300,
                            lineHeight: 1.1,
                          }}
                        >
                          {collections[currentSlide].title}
                        </h3>

                        <p
                          className={`text-gray-300 text-sm leading-relaxed mb-4 ${cormorant.className}`}
                        >
                          {collections[currentSlide].description}
                        </p>

                        <div className="flex items-center justify-between mb-6">
                          <p
                            className={`text-[#D4B78F] text-lg ${playfair.className}`}
                            style={{ fontWeight: 300 }}
                          >
                            {collections[currentSlide].price}
                          </p>
                        </div>
                        <Link href={"#collection"}>
                          <motion.button
                            className="group px-6 py-2.5 text-xs font-light tracking-[0.15em] uppercase border border-[#D4B78F]/30 text-[#D4B78F] transition-all duration-500 flex items-center gap-3 hover:border-[#D4B78F] hover:gap-4"
                            whileHover={{
                              boxShadow: "0 0 15px rgba(212, 183, 143, 0.15)",
                            }}
                            whileTap={{ scale: 0.98 }}
                          >
                            View Collection
                            <ArrowRight className="w-4 h-4 transition-transform duration-500" />
                          </motion.button>
                        </Link>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop/Tablet Layout (≥ 768px) */}
          <div className="hidden md:block">
            <div className="relative h-[600px] lg:h-[700px] overflow-hidden">
              <AnimatePresence mode="wait" custom={currentSlide}>
                <motion.div
                  key={currentSlide}
                  custom={currentSlide}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.3 },
                  }}
                  className="absolute inset-0 flex items-center justify-between gap-8 lg:gap-16 px-4 lg:px-0"
                >
                  {/* Image Section */}
                  <div className="relative w-1/2 h-full">
                    <div className="absolute top-[-10px] left-[-10px] lg:top-[-15px] lg:left-[-15px] w-[calc(100%+20px)] lg:w-[calc(100%+30px)] h-[calc(100%+20px)] lg:h-[calc(100%+30px)] border border-[rgba(255,255,255,0.08)] z-10"></div>
                    <div className="relative w-full h-full overflow-hidden">
                      <Image
                        src={collections[currentSlide].image}
                        alt={collections[currentSlide].title}
                        fill
                        className="object-cover"
                        sizes="50vw"
                      />
                    </div>

                    {/* Image Overlay Info */}
                    <div className="absolute bottom-[-20px] right-[-20px] lg:bottom-[-25px] lg:right-[-25px] px-6 lg:px-8 py-4 lg:py-6 bg-black/90 backdrop-blur-sm border-t border-l border-[rgba(255,255,255,0.1)] z-20">
                      <p
                        className={`text-[#B29F7E] text-xs tracking-[0.2em] uppercase mb-1 ${cormorant.className}`}
                      >
                        {collections[currentSlide].category}
                      </p>
                      <p
                        className={`text-white/60 text-xs ${cormorant.className}`}
                      >
                        {collections[currentSlide].year}
                      </p>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="w-1/2 flex flex-col justify-center h-full py-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                    >
                      <p
                        className={`text-[#B29F7E] text-xs tracking-[0.2em] lg:tracking-[0.25em] uppercase mb-4 ${cormorant.className}`}
                      >
                        {collections[currentSlide].subtitle}
                      </p>

                      <h3
                        className={`text-white mb-6 lg:mb-8 ${playfair.className}`}
                        style={{
                          fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                          letterSpacing: "-0.02em",
                          fontWeight: 300,
                          lineHeight: 1.1,
                        }}
                      >
                        {collections[currentSlide].title}
                      </h3>

                      <div className="w-12 lg:w-16 h-[1px] bg-gradient-to-r from-[#D4B78F] to-transparent mb-6 lg:mb-8"></div>

                      <p
                        className={`text-gray-300 text-sm lg:text-base leading-relaxed mb-8 lg:mb-10 max-w-md lg:max-w-lg ${cormorant.className}`}
                        style={{
                          fontSize: "clamp(0.9rem, 1.5vw, 1.1rem)",
                          fontWeight: 300,
                        }}
                      >
                        {collections[currentSlide].description}
                      </p>

                      <div className="flex items-center justify-between mb-8 lg:mb-12">
                        <p
                          className={`text-[#D4B78F] text-lg ${playfair.className}`}
                          style={{ fontWeight: 300 }}
                        >
                          {collections[currentSlide].price}
                        </p>
                      </div>
                      <Link href={"#collection"}>
                        <motion.button
                          className="group px-6 lg:px-8 py-2.5 lg:py-3 text-xs font-light tracking-[0.15em] lg:tracking-[0.2em] uppercase border border-[#D4B78F]/30 text-[#D4B78F] transition-all duration-500 flex items-center gap-3 hover:border-[#D4B78F] hover:gap-5"
                          whileHover={{
                            boxShadow: "0 0 15px rgba(212, 183, 143, 0.15)",
                          }}
                          whileTap={{ scale: 0.98 }}
                        >
                          View Collection
                          <ArrowRight className="w-4 h-4 transition-transform duration-500" />
                        </motion.button>
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between mt-8 sm:mt-12 gap-6 sm:gap-0">
            {/* Slider Indicators */}
            <div className="flex items-center gap-3 sm:gap-4">
              {collections.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-[1px] transition-all duration-500 ${
                    index === currentSlide
                      ? "w-8 sm:w-12 bg-[#D4B78F]"
                      : "w-4 sm:w-6 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-3 sm:gap-4">
              <motion.button
                onClick={prevSlide}
                className="p-2.5 sm:p-3 border border-white/10 text-white/60 hover:text-[#D4B78F] hover:border-[#D4B78F]/30 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>

              <motion.button
                onClick={nextSlide}
                className="p-2.5 sm:p-3 border border-white/10 text-white/60 hover:text-[#D4B78F] hover:border-[#D4B78F]/30 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
            </div>
          </div>

          {/* Slide Counter */}
          <div className="flex items-center justify-center mt-6 sm:mt-8">
            <p
              className={`text-white/40 text-xs tracking-widest ${cormorant.className}`}
            >
              {String(currentSlide + 1).padStart(2, "0")} /{" "}
              {String(collections.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;
