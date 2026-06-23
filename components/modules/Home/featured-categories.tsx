"use client"
import { categories } from "@/app/data/categories-data";
import Image from "next/image";



export function FeaturedCategories() {
  return (
      <section className="w-full max-w-375 mx-auto px-4 py-12 bg-white dark:bg-zinc-950">
      
      {/* Dynamic Gradient Title Section */}
      <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-12 tracking-tight">
        Featured{" "}
        <span className="bg-linear-to-r from-[#f37021] via-[#e24e54] to-[#7c3aed] bg-clip-text text-transparent">
          Categories
        </span>
      </h2>

      {/* Smart Fluid Responsive Grid */}
      {/* 2 columns on tiny mobiles, 3 on standard mobile, 4 on small tablets, 6 on tablets, 8 on desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-x-4 gap-y-10">
        {categories.map((category) => {
        // const Image = category.imageUrl;
          return (
            <div
              key={category.id}
              className="group flex flex-col items-center text-center cursor-pointer select-none transition-all duration-200 hover:-translate-y-1"
            >
              {/* Icon Interactive Container Box */}
              <div className="w-20 h-20 flex items-center justify-center dark:bg-zinc-900 border dark:border-zinc-800 rounded-2xl p-4 transition-all duration-300 group-hover:bg-zinc-100/80 group-hover:border-zinc-300 dark:group-hover:bg-zinc-800/80 dark:group-hover:border-zinc-700 shadow-sm group-hover:shadow">
               <Image
                    src={category.imageUrl}
                    alt={category.name}
                    width={800}
                    height={400}
                    className="object-contain"
                    />
                
              </div>

              {/* Label Typography */}
              <span className="mt-4 text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 transition-colors duration-200 group-hover:text-zinc-950 dark:group-hover:text-zinc-50 line-clamp-2 max-w-27.5">
                {category.name}
              </span>
            </div>
          );
        })}
      </div>

    </section>

  );
}

export default FeaturedCategories;