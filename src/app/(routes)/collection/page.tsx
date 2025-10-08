import React from "react";
import Collectoins from "@/components/Collectoins";
import Link from "next/link";
import { Home } from "lucide-react";

const page = () => {
  return (
    <div>
      {/* Navigation Link */}
      <div className="bg-black p-4">
        <Link href="/">
          <button className="flex items-center gap-2 text-[#D4B78F] hover:text-[#B29F7E] transition-colors duration-300 font-medium text-sm sm:text-base">
            <Home className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Back to Home</span>
          </button>
        </Link>
      </div>

      <Collectoins />
    </div>
  );
};

export default page;