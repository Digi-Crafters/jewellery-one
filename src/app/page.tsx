import AboutUs from "@/components/AboutUs";
import Collectoins from "@/components/Collectoins";
import ContactUs from "@/components/ContactUs";
import FeaturedCollection from "@/components/FeaturedCollection";
import Hero from "@/components/Hero";

import React from "react";

const page = () => {
  return (
    <div>
      <Hero />
      <FeaturedCollection />
      <Collectoins />
      <AboutUs />
      <ContactUs />
    </div>
  );
};

export default page;
