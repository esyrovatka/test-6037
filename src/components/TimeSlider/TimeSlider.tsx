import React, { FC } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import styles from "./TimeSlider.module.scss";
import { ChevronRightIcon } from "@/assets/icons";

interface ITimeSliderProps {
  slides: string[];
  selectedTime: string | null;
  handleChangeSelectedTime: (time: string) => void;
}
const TimeSlider: FC<ITimeSliderProps> = ({ slides, selectedTime, handleChangeSelectedTime }) => {
  return (
    <div className={styles.wrapper}>
      <Swiper
        modules={[Navigation]}
        navigation={{
          nextEl: ".next-btn",
          prevEl: ".prev-btn",
        }}
        slidesPerView="auto"
        spaceBetween={8}
      >
        {slides.map(time => {
          const isSelected = selectedTime === time;

          return (
            <SwiperSlide key={time} className={`${styles.slide}`}>
              <div className={`${styles.slide__info} ${isSelected ? styles.selected : ""}`} onClick={() => handleChangeSelectedTime(time)}>
                <p className={styles.slide__day}>{time}</p>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className={styles.nav}>
        <button className={`${styles.prevBtn} prev-btn`} type="button">
          <ChevronRightIcon />
        </button>
        <button className={`${styles.nextBtn} next-btn`} type="button">
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
};

export default TimeSlider;
