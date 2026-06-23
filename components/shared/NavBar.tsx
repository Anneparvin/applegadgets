"use client";

import Link from "next/link";
import {
  ArrowLeftRight,
  ShoppingCart,
  User,
  Gift,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Container from "./Container";

interface NavbarProps {
  cartCount?: number;
}

const navLinks = [
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "Pre-order",
    href: "/pre-order",
  },
  {
    label: "Offers",
    href: "/offers",
    icon: Gift,
    highlight: true,
  },
  {
    label: "Compare",
    href: "/compare",
    icon: ArrowLeftRight,
  },
];

export default function Navbar({
  cartCount = 0,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 bg-black border-b border-zinc-800">
      <Container>
      <div className="mx-auto flex h-26 max-w-[1600px] items-center justify-between px-8">
        {/* Logo */}
        <div className="container mx-auto flex h-80 items-center justify-between px-10">
        <Image
          src="https://i.ibb.co/LMGs4G8/Gemini-Generated-Image-edacmuedacmuedac-removebg-preview.png"
          alt="Logo"
          width={250}
          height={100}
          priority
        />
      </div>

        {/* Search */}
         <div className="hidden md:block flex-1 max-w-lg mx-4 lg:mx-8">
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search apple products..."
                  className="w-full pl-4 pr-11 py-2 bg-gray-50 
                           rounded-full text-sm focus:outline-none focus:ring-2 
                           focus:ring-primary/30 focus:border-primary transition-all"
                />
                <Search
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#3F0113]"
                  size={18}
                />
              </div>
            </div>

        {/* Right Side */}
        <div className="flex items-center gap-8">
          <nav className="hidden xl:flex items-center gap-8">
            {navLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`
                    flex items-center gap-2
                    text-[18px]
                    font-semibold
                    transition-all
                    duration-300
                    hover:text-orange-400
                     whitespace-nowrap
                    
                    ${
                      item.highlight
                        ? "text-orange-500"
                        : "text-white"
                    }
                  `}
                >
                  {Icon && <Icon size={18} />}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Cart */}
          <Button
            variant="ghost"
            size="icon"
            className="
              relative
              h-14
              w-14
              rounded-full
              border
              border-zinc-600
              text-white
              hover:bg-zinc-900
            "
          >
            <ShoppingCart size={24} />

            {cartCount > 0 && (
              <span
                className="
                  absolute
                  right-1
                  top-1
                  flex
                  h-6
                  w-6
                  items-center
                  justify-center
                  rounded-full
                  bg-orange-500
                  text-xs
                  font-bold
                  text-white
                "
              >
                {cartCount}
              </span>
            )}
          </Button>

          {/* Profile */}
          <Button
            variant="ghost"
            size="icon"
            className="
              h-14
              w-14
              rounded-full
              border
              border-white
              text-white
              hover:bg-zinc-900
              
            "
          >
            <User size={10} />
          </Button>
        </div>
      </div>
      </Container>
    </header>
  );
}