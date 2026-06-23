"use client";

import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { MegaMenuCategory } from "@/components/types/menu";

interface MegaMenuProps {
  category: MegaMenuCategory;
}

export default function MegaMenu({
  category,
}: MegaMenuProps) {
  return (
    <div className="group relative">
      <button
        className="
          flex items-center gap-2
          whitespace-nowrap
          text-[15px]
          font-medium
          text-zinc-800
          transition-colors
          duration-300
          hover:bg-orange-500
        "
      >
        {category.title}

        <ChevronDown
          size={16}
          className="transition-transform duration-300 group-hover:rotate-180"
        />
      </button>

      <div
        className="
          invisible absolute left-0 top-full z-50 mt-3
          w-64 rounded-2xl border
          border-zinc-200 bg-white
          p-3 shadow-xl
          opacity-0
          transition-all duration-300
          group-hover:visible
          group-hover:opacity-100
        "
      >
        {category.items.map((item) => (
        <div key={item.name} className="group/item relative">
            <Link
              href={item.href}
              className="
              flex flex-col
                 rounded-lg px-3 py-2
                text-sm text-zinc-600
                transition-all duration-300
                hover:text-orange-500
              "
            >
              {item.name}
               {item.children && (
                <ChevronRight size={14} />
            )}
            </Link>

              {item.children && (
      <div
        className="
           absolute left-full top-0 ml-2
          w-52 rounded-xl border p-2
          shadow-xl opacity-0
          transition-all
          group-hover/item:visible
          group-hover/item:opacity-100
        "
      >
        {item.children.map((child) => (
          <Link
            key={child.name}
            href={child.href}
            className="
              block rounded-lg px-3 py-2
              text-sm
              bg-white
              text-orange-100
              hover:text-white
              hover:bg-orange-400
            "
          >
            {child.name}
          </Link>
        ))}
      </div>
    )}
          </div>
))}
      </div>
    </div>
  );
}