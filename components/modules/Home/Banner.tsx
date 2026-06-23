"use client";

import Image from "next/image";
import Container from "@/components/shared/Container";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card } from "@/components/ui/card";
import Autoplay from "embla-carousel-autoplay";

const sliderImages = [
  "https://i.ibb.co/wZvrnFf8/EMI-3.png",
  "https://i.ibb.co/60X3W5s2/Chat-GPT-Image-Jun-22-2026-11-50-40-PM.png",
  "https://i.ibb.co/Fb8nFDkJ/Gemini-Generated-Image-q0nhyyq0nhyyq0nh.png",
  "https://i.ibb.co/wh9gx8Z1/Gemini-Generated-Image-kupb3ekupb3ekupb.png",
  "https://i.ibb.co/qLZbd5DR/Gemini-Generated-Image-546fo2546fo2546f.png",
  "https://i.ibb.co/tpTvsXdk/Gemini-Generated-Image-740tvz740tvz740t.png",
  "https://i.ibb.co/1YZZJYkz/Gemini-Generated-Image-5rieek5rieek5rie.png",
  
];

const sideBanners = [
  "https://i.ibb.co/0pT0kNFc/Apple-G1.png",
  "https://i.ibb.co/6cmmSf5J/Apple-G2.png",
];

export default function Banner() {
  return (
    <Container>
      <section className="mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          
          {/* Left Carousel */}
          <div className="lg:col-span-3 overflow-hidden rounded-2xl p-0">
            <Carousel
            opts={{
                loop: true, // Enables infinite looping
              }}
              plugins={[
                Autoplay({
                  delay: 3000,
                }),
              ]}
              className="w-full"
            >
              <CarouselContent>
                {sliderImages.map((image, index) => (
                  <CarouselItem key={index}>
                    <Card className="overflow-hidden border-0">
                      <Image
                        src={image}
                        alt={`Banner ${index + 1}`}
                        width={1200}
                        height={500}
                        className="w-full h-62.5 md:h-87.5 lg:h-125 object-cover"
                      />
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </div>

          {/* Right Cards */}
          <div className="flex flex-col gap-4">
            {sideBanners.map((image, index) => (
              <div
                key={index}
                className="overflow-hidden border-0"
              >
                <Image
                  src={image}
                  alt={`Side Banner ${index + 1}`}
                  width={500}
                  height={250}
                  className="w-full h-42.5 lg:h-60.5 object-cover rounded-xl"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </Container>
  );
}