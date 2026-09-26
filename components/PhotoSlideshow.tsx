"use client";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { publicContent } from "@/content/public";

export default function PhotoSlideshow() {
  const { publicPhotos, slideshow } = publicContent;

  return (
    <section
      aria-labelledby="photos-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-soft-gradient"
    >
      <div className="container-romantic">
        <div className="text-center mb-12 lg:mb-16">
          <span className="eyebrow mb-5">{slideshow.eyebrow}</span>
          <h2
            id="photos-heading"
            className="section-title mt-5 text-center text-balance max-w-2xl mx-auto"
          >
            {slideshow.title}
          </h2>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-purple-200/50 via-lavender-soft/30 to-gold-soft/30 blur-2xl opacity-60" />
          <div className="relative">
            <Swiper
              modules={[Autoplay, Pagination, Navigation, EffectFade]}
              loop={true}
              autoplay={{
                delay: 5200,
                disableOnInteraction: false,
              }}
              pagination={{ clickable: true }}
              navigation={true}
              grabCursor={true}
              effect="fade"
              breakpoints={{
                320: {
                  slidesPerView: 1,
                  spaceBetween: 16,
                },
                768: {
                  slidesPerView: 1,
                  spaceBetween: 24,
                },
              }}
              className="!rounded-2xl"
            >
              {publicPhotos.map((photo) => (
                <SwiperSlide key={photo.id}>
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(min-width: 768px) 768px, 92vw"
                      className="w-full h-full object-cover rounded-2xl shadow-romantic"
                    />
                    {photo.caption && (
                      <div className="absolute inset-x-4 bottom-4 rounded-xl bg-black/45 backdrop-blur px-4 py-2 text-cream italic font-serif text-sm md:text-base">
                        {photo.caption}
                      </div>
                    )}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
