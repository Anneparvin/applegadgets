"use client"
import Container from "./Container";
import MegaMenu from "./MegaMenu";

import { megaMenuData } from "@/app/data/mega-menu";

export default function CategoryNavbar() {
  return (
    <section className="border-y bg-[#f6f6f6]">
      <Container>
        <div
          className="
            flex items-center gap-8
            py-5"
            >
          {megaMenuData.map((category) => (
            <MegaMenu
              key={category.title}
              category={category}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}