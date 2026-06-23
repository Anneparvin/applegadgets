"use client";

import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="relative w-full max-w-300">
      <Search
        size={22}
        className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-300"
      />

      <input
        type="text"
        placeholder="Search..."
        className="
         h-15
          w-full
          lg:w-full
          rounded-full
          border
          border-zinc-700
          bg-[#474747]
          pl-14
          pr-6
          text-[18px]
          font-medium
          text-white
          placeholder:text-zinc-200
          outline-none
          transition-all
          duration-300
          hover:bg-white
          focus:bg-[#4d4d4d]
          focus:border-orange-500/50
          focus:ring-2
          focus:ring-orange-500/20
          shadow-[0_10px_30px_rgba(0,0,0,0.25)]
        "
      />
    </div>
  );
}