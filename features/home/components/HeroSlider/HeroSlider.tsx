"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  EffectFade,
  Navigation,
  Pagination,
  A11y,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./HeroSlider.module.css";

type HeroSliderProps = {
    slides: React.ReactNode[];
}

export default function HeroSlider({slides} : HeroSliderProps) {
  const hasMany = slides.length > 1;

  return (
    <Swiper
      modules={[Autoplay, EffectFade, Navigation, Pagination, A11y]}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      speed={900}
      loop={hasMany}
      allowTouchMove={hasMany}
      navigation={hasMany}
      pagination={hasMany ? { clickable: true } : false}
      className={styles.swiper}
    >
      {slides.map((slide, i) => (
        <SwiperSlide key={i} className={styles.slide}>
          {slide}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}