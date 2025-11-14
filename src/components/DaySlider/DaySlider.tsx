import React, { FC } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import { IDayItem } from "@/utils";

import "swiper/css";
import "swiper/css/navigation";

import styles from "./DaySlider.module.scss";
import { ChevronRightIcon } from "@/assets/icons";

interface IDaySliderProps {
  slides: IDayItem[];
  selectedDay: number | null;
  handleChangeSelectedDay: (timestamp: number) => void;
}
const DaySlider: FC<IDaySliderProps> = ({ slides, selectedDay, handleChangeSelectedDay }) => {
  return (
    <div className={styles.wrapper}>
      <Swiper
        modules={[Navigation]}
        navigation={{
          nextEl: ".day-next-btn",
          prevEl: ".day-prev-btn",
        }}
        slidesPerView="auto"
        spaceBetween={8}
      >
        {slides.map((slide, i) => {
          const showMonth = i === 0 || slide.month !== slides[i - 1].month;
          const isSelected = selectedDay === slide.timestamp;

          return (
            <SwiperSlide key={slide.timestamp} className={`${styles.slide}`}>
              <div className={`${styles.slide}`}>
                <p className={styles.slide__month}>{showMonth && slide.month}</p>
                <div
                  className={`${styles.slide__info} ${isSelected ? styles.selected : ""}`}
                  onClick={() => handleChangeSelectedDay(slide.timestamp)}
                >
                  <p className={styles.slide__day}>{slide.dayName}</p>
                  <p className={styles.slide__day}>{slide.day}</p>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className={styles.nav}>
        <button className={`${styles.prevBtn} day-prev-btn`} type="button">
          <ChevronRightIcon />
        </button>
        <button className={`${styles.nextBtn} day-next-btn`} type="button">
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
};

export default DaySlider;
