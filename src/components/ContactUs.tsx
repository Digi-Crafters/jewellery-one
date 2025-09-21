"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  Heart,
} from "lucide-react";
import { Playfair_Display, Cormorant } from "next/font/google";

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

const ContactSection = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [hoveredContact, setHoveredContact] = useState<string | null>(null);
  interface FormData {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "General Inquiry",
      message: "",
    });
  };

  // Animation variants with TypeScript compatibility
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Define animation transitions directly on motion components

  interface ContactInfo {
    icon: React.ElementType;
    title: string;
    primary: string;
    secondary: string;
    id: string;
  }

  const contactInfo: ContactInfo[] = [
    {
      icon: Phone,
      title: "Private Consultation",
      primary: "+1 (212) 555-LUXE",
      secondary: "Available 24/7 for VIP clients",
      id: "phone",
    },
    {
      icon: Mail,
      title: "Exclusive Inquiries",
      primary: "concierge@luxurycollection.com",
      secondary: "Response within 2 hours",
      id: "email",
    },
    {
      icon: MapPin,
      title: "Flagship Atelier",
      primary: "432 Fifth Avenue, Diamond District",
      secondary: "New York, NY 10018",
      id: "location",
    },
    {
      icon: Clock,
      title: "Private Viewings",
      primary: "By Appointment Only",
      secondary: "Mon-Sat: 10AM-7PM | Sun: Private Events",
      id: "hours",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-black via-[#0A0A0A] to-[#1A1A1A] py-24 overflow-hidden relative">
      {/* Subtle background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4B78F] opacity-3 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#B29F7E] opacity-5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-8 mb-8">
            <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-[#D4B78F]"></div>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-[#B29F7E]" />
            </motion.div>
            <p
              className={`text-[#B29F7E] text-xs tracking-[0.3em] uppercase ${cormorant.className}`}
            >
              Connect With Us
            </p>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
              <Heart className="w-4 h-4 text-[#B29F7E]" />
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
            Experience <span className="text-[#D4B78F]">Personal Service</span>
          </h2>

          <p
            className={`text-gray-400 max-w-3xl mx-auto text-base leading-relaxed ${cormorant.className}`}
            style={{ fontSize: "1.1rem" }}
          >
            Our dedicated team is here to assist you with bespoke consultations,
            private viewings, and personalized service that befits the luxury of
            our collections.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-start">
          {/* Contact Information */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-8"
          >
            {contactInfo.map((contact) => (
              <motion.div
                key={contact.id}
                variants={fadeInUp}
                transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
                className="group relative"
                onMouseEnter={() => setHoveredContact(contact.id)}
                onMouseLeave={() => setHoveredContact(null)}
              >
                <div className="flex items-start gap-6 p-8 bg-[#111111] border border-[rgba(255,255,255,0.05)] hover:border-[rgba(212,183,143,0.2)] transition-all duration-500">
                  <div className="flex-shrink-0 p-4 border border-[#D4B78F]/30 group-hover:border-[#D4B78F] transition-colors duration-300">
                    <contact.icon className="w-6 h-6 text-[#D4B78F]" />
                  </div>

                  <div className="flex-grow">
                    <h3
                      className={`text-white group-hover:text-[#D4B78F] transition-colors duration-300 mb-3 ${playfair.className}`}
                      style={{ fontSize: "1.3rem", fontWeight: 300 }}
                    >
                      {contact.title}
                    </h3>

                    <p
                      className={`text-[#D4B78F] mb-2 ${cormorant.className}`}
                      style={{ fontSize: "1rem", fontWeight: 400 }}
                    >
                      {contact.primary}
                    </p>

                    <p
                      className={`text-gray-400 text-sm leading-relaxed ${cormorant.className}`}
                    >
                      {contact.secondary}
                    </p>
                  </div>

                  {/* Subtle decorative element */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: hoveredContact === contact.id ? 1 : 0,
                      scale: hoveredContact === contact.id ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute top-4 right-4 w-2 h-2 bg-[#D4B78F] rounded-full"
                  />
                </div>
              </motion.div>
            ))}

            {/* Additional Information */}
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
              className="mt-12 p-8 bg-gradient-to-br from-[#D4B78F]/5 to-transparent border border-[#D4B78F]/10"
            >
              <h4
                className={`text-white mb-4 ${playfair.className}`}
                style={{ fontSize: "1.2rem", fontWeight: 300 }}
              >
                Exclusive Services
              </h4>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-1 bg-[#D4B78F] rounded-full"></div>
                  <span className={`text-gray-400 ${cormorant.className}`}>
                    Private collection viewings in our secure salon
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1 h-1 bg-[#D4B78F] rounded-full"></div>
                  <span className={`text-gray-400 ${cormorant.className}`}>
                    Bespoke design consultations with master craftsmen
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1 h-1 bg-[#D4B78F] rounded-full"></div>
                  <span className={`text-gray-400 ${cormorant.className}`}>
                    Complimentary worldwide shipping and insurance
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1 h-1 bg-[#D4B78F] rounded-full"></div>
                  <span className={`text-gray-400 ${cormorant.className}`}>
                    Lifetime authenticity guarantee and service
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Enhanced Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="sticky top-8"
          >
            <div className="bg-gradient-to-b from-[#111111] to-[#0A0A0A] p-10 border border-[rgba(255,255,255,0.08)] backdrop-blur-sm">
              <div className="text-center mb-8">
                <h3
                  className={`text-white mb-4 ${playfair.className}`}
                  style={{ fontSize: "1.8rem", fontWeight: 300 }}
                >
                  Begin Your Journey
                </h3>
                <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4B78F] to-transparent mx-auto"></div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className={`block text-[#B29F7E] mb-3 text-sm tracking-wide ${cormorant.className}`}
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-[rgba(25,25,25,0.8)] border border-[rgba(255,255,255,0.1)] px-4 py-3 text-white placeholder-gray-500 focus:border-[#D4B78F] focus:outline-none transition-all duration-300"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className={`block text-[#B29F7E] mb-3 text-sm tracking-wide ${cormorant.className}`}
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-[rgba(25,25,25,0.8)] border border-[rgba(255,255,255,0.1)] px-4 py-3 text-white placeholder-gray-500 focus:border-[#D4B78F] focus:outline-none transition-all duration-300"
                      placeholder="Your phone"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className={`block text-[#B29F7E] mb-3 text-sm tracking-wide ${cormorant.className}`}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-[rgba(25,25,25,0.8)] border border-[rgba(255,255,255,0.1)] px-4 py-3 text-white placeholder-gray-500 focus:border-[#D4B78F] focus:outline-none transition-all duration-300"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className={`block text-[#B29F7E] mb-3 text-sm tracking-wide ${cormorant.className}`}
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full bg-[rgba(25,25,25,0.8)] border border-[rgba(255,255,255,0.1)] px-4 py-3 text-white focus:border-[#D4B78F] focus:outline-none transition-all duration-300"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Private Viewing">
                      Private Viewing Request
                    </option>
                    <option value="Bespoke Design">
                      Bespoke Design Consultation
                    </option>
                    <option value="Collection Information">
                      Collection Information
                    </option>
                    <option value="Investment Pieces">Investment Pieces</option>
                    <option value="After-Sales Service">
                      After-Sales Service
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className={`block text-[#B29F7E] mb-3 text-sm tracking-wide ${cormorant.className}`}
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className="w-full bg-[rgba(25,25,25,0.8)] border border-[rgba(255,255,255,0.1)] px-4 py-3 text-white placeholder-gray-500 focus:border-[#D4B78F] focus:outline-none transition-all duration-300 resize-none"
                    placeholder="Tell us about your jewelry aspirations..."
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full py-4 px-8 text-xs font-light tracking-[0.2em] uppercase border border-[#D4B78F] text-[#D4B78F] transition-all duration-500 flex items-center justify-center gap-3 hover:bg-[#D4B78F] hover:text-black hover:gap-5"
                  whileHover={{
                    boxShadow: "0 0 25px rgba(212, 183, 143, 0.3)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Private Message
                  <Send className="w-4 h-4 transition-transform duration-500" />
                </motion.button>

                <p
                  className={`text-gray-500 text-xs text-center leading-relaxed ${cormorant.className}`}
                >
                  All inquiries are handled with complete discretion and
                  confidentiality. We typically respond within 2 hours during
                  business days.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              className="bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] p-10 max-w-lg w-full border border-[rgba(212,183,143,0.2)] relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 p-2 text-white/60 hover:text-[#D4B78F] transition-colors duration-300"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-20 h-20 bg-gradient-to-br from-[#D4B78F]/20 to-[#B29F7E]/10 border border-[#D4B78F]/30 rounded-full flex items-center justify-center mx-auto mb-8"
                >
                  <MessageCircle className="text-[#D4B78F] w-8 h-8" />
                </motion.div>

                <h3
                  className={`text-white mb-4 ${playfair.className}`}
                  style={{ fontSize: "1.8rem", fontWeight: 300 }}
                >
                  Message Noted
                </h3>

                <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4B78F] to-transparent mx-auto mb-6"></div>

                <p
                  className={`text-gray-300 mb-8 leading-relaxed ${cormorant.className}`}
                  style={{ fontSize: "1rem" }}
                >
                  Thank you for your interest in our exclusive collections.
                  While our contact system is currently being enhanced, please
                  reach out directly via phone or email for immediate assistance
                  with your luxury jewelry needs.
                </p>

                <motion.button
                  onClick={closeModal}
                  className="px-8 py-3 text-xs font-light tracking-[0.2em] uppercase border border-[#D4B78F] text-[#D4B78F] transition-all duration-300 flex items-center gap-3 mx-auto hover:bg-[#D4B78F] hover:text-black hover:gap-5"
                  whileHover={{
                    boxShadow: "0 0 20px rgba(212, 183, 143, 0.2)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Understood
                  <X className="w-4 h-4 transition-transform duration-500" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ContactSection;
