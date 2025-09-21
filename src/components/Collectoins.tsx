"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Playfair_Display, Cormorant } from "next/font/google";

// Import your collections data
import collectionsData from "../data//collection.json";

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

const Collections = () => {
  const [hoveredCollection, setHoveredCollection] = useState<string | null>(
    null
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Properly typed animation variants for Framer Motion
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section className="bg-gradient-to-b from-black via-[#0A0A0A] to-[#1A1A1A] py-24 overflow-hidden" id="collection">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-8 mb-8">
            <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-[#D4B78F]"></div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4 text-[#B29F7E]" />
            </motion.div>
            <p
              className={`text-[#B29F7E] text-xs tracking-[0.3em] uppercase ${cormorant.className}`}
            >
              All Collections
            </p>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4 text-[#B29F7E]" />
            </motion.div>
            <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-[#D4B78F]"></div>
          </div>

          <h2
            className={`text-white mb-6 ${playfair.className}`}
            style={{
              fontSize: "clamp(2.8rem, 5vw, 4rem)",
              letterSpacing: "-0.02em",
              fontWeight: 300,
              lineHeight: 1.1,
            }}
          >
            Discover Our <span className="text-[#D4B78F]">Collections</span>
          </h2>

          <p
            className={`text-gray-400 max-w-3xl mx-auto text-base leading-relaxed ${cormorant.className}`}
            style={{ fontSize: "1.1rem" }}
          >
            Each collection tells a unique story of craftsmanship, heritage, and
            artistic vision. From timeless classics to contemporary
            masterpieces, explore jewelry that transcends generations.
          </p>
        </motion.div>

        {/* Collections Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {collectionsData.collections.map((collection) => (
            <motion.div
              key={collection.id}
              variants={itemVariants}
              transition={{
                duration: 0.8,
                ease: [0.42, 0, 0.58, 1], // cubic-bezier for easeInOut
              }}
              className="group relative"
              onMouseEnter={() =>
                setHoveredCollection(collection.id as string | null)
              }
              onMouseLeave={() => setHoveredCollection(null)}
            >
              <Link href={`/collection/${collection.id}`}>
                <div className="relative overflow-hidden bg-[#111111] border border-[rgba(56, 48, 48, 0.05)] hover:border-[rgba(212,183,143,0.2)] transition-all duration-500">
                  {/* Image Container */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={collection.image}
                      alt={collection.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-500" />

                    {/* Featured Badge */}
                    {collection.featured && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="absolute top-4 right-4 px-3 py-1 bg-[#D4B78F]/90 backdrop-blur-sm"
                      >
                        <p
                          className={`text-black text-xs tracking-widest uppercase font-medium ${cormorant.className}`}
                        >
                          Featured
                        </p>
                      </motion.div>
                    )}

                    {/* Hover Overlay Content */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{
                        opacity: hoveredCollection === collection.id ? 1 : 0,
                        y: hoveredCollection === collection.id ? 0 : 20,
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="text-center px-6">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-6 py-2.5 border border-white/30 text-white text-xs tracking-[0.2em] uppercase hover:border-[#D4B78F] hover:text-[#D4B78F] transition-all duration-300 flex items-center gap-2 mx-auto backdrop-blur-sm"
                        >
                          View Collection
                          <ArrowRight className="w-3 h-3" />
                        </motion.button>
                      </div>
                    </motion.div>

                    {/* Category Tag */}
                    <div className="absolute bottom-4 left-4 px-4 py-2 bg-black/80 backdrop-blur-sm border-t border-l border-[rgba(255,255,255,0.1)]">
                      <p
                        className={`text-[#B29F7E] text-xs tracking-[0.2em] uppercase ${cormorant.className}`}
                      >
                        {collection.category}
                      </p>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-8">
                    <div className="mb-4">
                      <p
                        className={`text-[#B29F7E] text-xs tracking-[0.25em] uppercase mb-3 ${cormorant.className}`}
                      >
                        {collection.subtitle}
                      </p>

                      <h3
                        className={`text-white group-hover:text-[#D4B78F] transition-colors duration-300 mb-4 ${playfair.className}`}
                        style={{
                          fontSize: "clamp(1.5rem, 2.5vw, 1.8rem)",
                          letterSpacing: "-0.01em",
                          fontWeight: 300,
                          lineHeight: 1.2,
                        }}
                      >
                        {collection.title}
                      </h3>
                    </div>

                    <div className="w-12 h-[1px] bg-gradient-to-r from-[#D4B78F] to-transparent mb-6 group-hover:w-16 transition-all duration-500"></div>

                    <p
                      className={`text-gray-400 text-sm leading-relaxed mb-6 ${cormorant.className}`}
                      style={{ fontSize: "0.95rem" }}
                    >
                      {collection.shortDescription}
                    </p>

                    {/* Price and Items Info */}
                    <div className="flex items-center justify-between mb-6">
                      <p
                        className={`text-[#D4B78F] text-base ${playfair.className}`}
                        style={{ fontWeight: 300 }}
                      >
                        {collection.priceRange}
                      </p>
                      <p
                        className={`text-gray-500 text-xs ${cormorant.className}`}
                      >
                        {collection.items.length} pieces
                      </p>
                    </div>

                    {/* Collection Stats */}
                    <div className="flex items-center gap-6 text-xs text-gray-500">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-[#D4B78F]"></div>
                        <span className={cormorant.className}>
                          {collection.year}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-[#D4B78F]"></div>
                        <span className={cormorant.className}>
                          {
                            collection.items.filter((item) => item.inStock)
                              .length
                          }{" "}
                          Available
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.6, 0.05, 0.01, 0.9],
            delay: 0.3,
          }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="max-w-2xl mx-auto">
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4B78F] to-transparent mx-auto mb-8"></div>

            <p
              className={`text-gray-400 text-sm leading-relaxed mb-8 ${cormorant.className}`}
            >
              Can&apos;t find what you&apos;re looking for? Our master craftsmen
              can create bespoke pieces tailored to your vision and desires.
            </p>

            <motion.button
              className="group px-8 py-3.5 text-xs font-light tracking-[0.2em] uppercase border border-[#D4B78F]/40 text-[#D4B78F] transition-all duration-500 flex items-center gap-3 hover:border-[#D4B78F] hover:gap-5 mx-auto"
              whileHover={{
                boxShadow: "0 0 20px rgba(212, 183, 143, 0.2)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              Custom Design Service
              <ArrowRight className="w-4 h-4 transition-transform duration-500" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Collections;
