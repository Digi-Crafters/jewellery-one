"use client"
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart, Award, Leaf, Users, Diamond, Clock, Globe, Shield } from 'lucide-react'
import { Playfair_Display, Cormorant } from 'next/font/google'
import Link from 'next/link'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap'
})

const cormorant = Cormorant({ 
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap'
})

const AboutUs = () => {
  // Define animation variants separately from transition for better TypeScript compatibility
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0
    }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const values = [
    {
      icon: Heart,
      title: "Passion for Excellence",
      description: "Every piece is crafted with unwavering dedication to perfection, reflecting our deep love for the art of jewelry making."
    },
    {
      icon: Award,
      title: "Master Craftsmanship",
      description: "Our artisans possess generations of expertise, employing time-honored techniques passed down through centuries."
    },
    {
      icon: Leaf,
      title: "Ethical Sourcing",
      description: "We ensure all materials are responsibly sourced, supporting fair trade practices and sustainable mining operations."
    },
    {
      icon: Shield,
      title: "Lifetime Quality",
      description: "Each piece undergoes rigorous quality control and comes with our comprehensive lifetime warranty and support."
    }
  ]

  const stats = [
    { number: "128", label: "Years of Heritage", description: "Since 1896" },
    { number: "15K+", label: "Satisfied Clients", description: "Worldwide" },
    { number: "500+", label: "Unique Designs", description: "Created" },
    { number: "25", label: "Master Craftsmen", description: "Expert Team" }
  ]

  return (
    <div className="bg-gradient-to-b from-black via-[#0A0A0A] to-[#1A1A1A] overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3"
            alt="Master craftsman at work"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-8 py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            
            {/* Left Content */}
            <div className="space-y-8">
              <motion.div 
                variants={fadeInUp}
                transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
              >
                <div className="flex items-center gap-6 mb-8">
                  <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#D4B78F]"></div>
                  <p className={`text-[#B29F7E] text-xs tracking-[0.3em] uppercase ${cormorant.className}`}>
                    Our Story
                  </p>
                </div>
                
                <h1 className={`text-white mb-8 ${playfair.className}`}
                    style={{ 
                      fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                      letterSpacing: '-0.02em',
                      fontWeight: 300,
                      lineHeight: 1.1
                    }}>
                  Crafting <span className="text-[#D4B78F]">Dreams</span><br />
                  Since 1896
                </h1>
              </motion.div>

              <motion.div 
                variants={fadeInUp}
                transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
              >
                <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4B78F] to-transparent mb-8"></div>
                
                <p className={`text-gray-300 text-lg leading-relaxed mb-8 ${cormorant.className}`}
                   style={{ fontSize: '1.2rem', fontWeight: 300 }}>
                  For over a century, we have been the guardians of exceptional jewelry craftsmanship. 
                  What began as a small atelier in the heart of the jewelry district has evolved into 
                  a beacon of luxury, artistry, and uncompromising quality.
                </p>

                <p className={`text-gray-400 leading-relaxed ${cormorant.className}`}>
                  Every piece that leaves our workshop carries with it the soul of our artisans, 
                  the weight of our heritage, and the promise of timeless beauty. We don&apos;t simply 
                  create jewelry; we craft heirlooms that tell stories across generations.
                </p>
              </motion.div>

              <motion.div 
                variants={fadeInUp}
                transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
                className="flex items-center gap-8"
              >
                <div className="text-center">
                  <p className={`text-[#D4B78F] text-3xl font-light mb-2 ${playfair.className}`}>
                    1896
                  </p>
                  <p className={`text-white/60 text-xs tracking-widest uppercase ${cormorant.className}`}>
                    Founded
                  </p>
                </div>
                <div className="w-[1px] h-12 bg-white/20"></div>
                <div className="text-center">
                  <p className={`text-[#D4B78F] text-3xl font-light mb-2 ${playfair.className}`}>
                    4th
                  </p>
                  <p className={`text-white/60 text-xs tracking-widest uppercase ${cormorant.className}`}>
                    Generation
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Image */}
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
              className="relative"
            >
              <div className="relative aspect-[4/5]">
                <div className="absolute top-[-15px] left-[-15px] w-[calc(100%+30px)] h-[calc(100%+30px)] border border-[rgba(255,255,255,0.1)] z-10"></div>
                <Image
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3"
                  alt="Luxury jewelry detail"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              
              <div className="absolute bottom-[-30px] right-[-30px] px-8 py-6 bg-black/90 backdrop-blur-sm border-t border-l border-[rgba(255,255,255,0.1)] z-20">
                <p className={`text-[#B29F7E] text-xs tracking-[0.2em] uppercase mb-2 ${cormorant.className}`}>
                  Master Craftsmanship
                </p>
                <p className={`text-white/80 text-xs ${cormorant.className}`}>
                  Hand-selected perfection
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="flex items-center justify-center gap-8 mb-8">
              <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-[#D4B78F]"></div>
              <p className={`text-[#B29F7E] text-xs tracking-[0.3em] uppercase ${cormorant.className}`}>
                Why Choose Us
              </p>
              <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-[#D4B78F]"></div>
            </div>
            
            <h2 className={`text-white mb-6 ${playfair.className}`}
                style={{ 
                  fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                  letterSpacing: '-0.02em',
                  fontWeight: 300,
                  lineHeight: 1.2
                }}>
              The Art of <span className="text-[#D4B78F]">Perfection</span>
            </h2>
            
            <p className={`text-gray-400 max-w-3xl mx-auto text-base leading-relaxed ${cormorant.className}`}
               style={{ fontSize: '1.1rem' }}>
              Our commitment to excellence transcends mere craftsmanship. We are custodians of tradition, 
              innovators of design, and guardians of ethical practices that honor both our craft and our world.
            </p>
          </motion.div>

          {/* Values Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
                className="group p-8 bg-[#111111] border border-[rgba(255,255,255,0.05)] hover:border-[rgba(212,183,143,0.2)] transition-all duration-500"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 p-3 border border-[#D4B78F]/30 group-hover:border-[#D4B78F] transition-colors duration-300">
                    <value.icon className="w-6 h-6 text-[#D4B78F]" />
                  </div>
                  
                  <div>
                    <h3 className={`text-white group-hover:text-[#D4B78F] transition-colors duration-300 mb-4 ${playfair.className}`}
                        style={{ fontSize: '1.3rem', fontWeight: 300 }}>
                      {value.title}
                    </h3>
                    
                    <p className={`text-gray-400 leading-relaxed ${cormorant.className}`}>
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-t border-b border-white/10"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <p className={`text-[#D4B78F] mb-2 group-hover:text-white transition-colors duration-300 ${playfair.className}`}
                     style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300 }}>
                    {stat.number}
                  </p>
                  <p className={`text-white text-sm tracking-wide uppercase mb-1 ${cormorant.className}`}>
                    {stat.label}
                  </p>
                  <p className={`text-gray-500 text-xs ${cormorant.className}`}>
                    {stat.description}
                  </p>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Promise Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            
            {/* Left Image */}
            <div className="relative order-2 lg:order-1">
              <div className="relative aspect-[5/4]">
                <Image
                  src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3"
                  alt="Ethical jewelry sourcing"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-4 p-6 bg-black/80 backdrop-blur-sm border border-[rgba(255,255,255,0.1)]">
                  <Globe className="w-8 h-8 text-[#D4B78F] flex-shrink-0" />
                  <div>
                    <p className={`text-white text-sm mb-1 ${playfair.className}`}>
                      Ethically Sourced Worldwide
                    </p>
                    <p className={`text-gray-400 text-xs ${cormorant.className}`}>
                      Supporting sustainable practices across 15+ countries
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-6 order-1 lg:order-2">
              <div className="flex items-center gap-6">
                <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#D4B78F]"></div>
                <p className={`text-[#B29F7E] text-xs tracking-[0.3em] uppercase ${cormorant.className}`}>
                  Our Promise
                </p>
              </div>
              
              <h3 className={`text-white ${playfair.className}`}
                  style={{ 
                    fontSize: 'clamp(2rem, 3.5vw, 2.5rem)',
                    letterSpacing: '-0.02em',
                    fontWeight: 300,
                    lineHeight: 1.2
                  }}>
                Ethical Beauty, <span className="text-[#D4B78F]">Sustainable Future</span>
              </h3>
              
              <div className="w-16 h-[1px] bg-gradient-to-r from-[#D4B78F] to-transparent"></div>
              
              <div className="space-y-4">
                <p className={`text-gray-300 leading-relaxed ${cormorant.className}`}
                   style={{ fontSize: '1.1rem' }}>
                  We believe that true luxury should never come at the expense of our planet or its people. 
                  Every diamond, every precious metal, every gemstone in our collection is sourced through 
                  ethical channels that support fair labor practices and environmental sustainability.
                </p>
                
                <p className={`text-gray-400 leading-relaxed ${cormorant.className}`}>
                  Our partnerships with certified mines and suppliers ensure that your jewelry not only 
                  tells your story but also contributes to a better world. When you choose us, you choose 
                  beauty with conscience, luxury with responsibility.
                </p>
              </div>

              {/* Quality Indicators */}
              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="flex items-center gap-3">
                  <Diamond className="w-5 h-5 text-[#D4B78F]" />
                  <span className={`text-white text-sm ${cormorant.className}`}>
                    Conflict-Free Diamonds
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Leaf className="w-5 h-5 text-[#D4B78F]" />
                  <span className={`text-white text-sm ${cormorant.className}`}>
                    Recycled Precious Metals
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-[#D4B78F]" />
                  <span className={`text-white text-sm ${cormorant.className}`}>
                    Fair Trade Certified
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#D4B78F]" />
                  <span className={`text-white text-sm ${cormorant.className}`}>
                    Handmade Excellence
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className={`text-white mb-6 ${playfair.className}`}
                style={{ 
                  fontSize: 'clamp(1.8rem, 3vw, 2.2rem)',
                  letterSpacing: '-0.02em',
                  fontWeight: 300
                }}>
              Experience the Difference of <span className="text-[#D4B78F]">True Craftsmanship</span>
            </h3>
            
            <p className={`text-gray-400 mb-8 leading-relaxed max-w-2xl mx-auto ${cormorant.className}`}>
              Visit our atelier to witness the artistry firsthand, or explore our collections online 
              to discover pieces that will become part of your legacy.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.button
                className="px-8 py-3.5 text-xs font-light tracking-[0.2em] uppercase border border-[#D4B78F] text-[#D4B78F] transition-all duration-500 hover:bg-[#D4B78F] hover:text-black"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link href={'/collection'}>Visit Our Collections</Link>
              </motion.button>
              
              <motion.button
                className="px-8 py-3.5 text-xs font-light tracking-[0.2em] uppercase border border-white/30 text-white transition-all duration-500 hover:border-white hover:bg-white hover:text-black"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Book Consultation
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs