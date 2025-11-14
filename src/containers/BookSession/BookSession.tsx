"use client";

import React, { FC } from "react";
import Image from "next/image";
import { Kaisei_Tokumin } from "next/font/google";
import { Button, DaySlider, TimeSlider } from "@/components";

import useBookSession from "./useBookSession";

import styles from "./BookSession.module.scss";

const kaiseiTokumin = Kaisei_Tokumin({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-kaisei-tokumin",
});

const BookSession: FC = () => {
  const { dayList, timeList, selectedData, handleChangeData, handleClick } = useBookSession();

  return (
    <div className={`${styles.session} ${kaiseiTokumin.variable}`}>
      <div className={styles.session__container}>
        <div className={styles.session__main}>
          <div className={styles.session__header}>
            <Image className={styles.session__avatar} alt="avatar" width={120} height={120} src="/images/avatar.png" />
            <div className={styles["session__header-info"]}>
              <h3 className={styles.session__title}>Book a Session</h3>
              <p className={styles.session__text}>Choose a date and time that is convenient for you to e-meet your stylist</p>
            </div>
          </div>
          <div className={styles.session__sliders}>
            <DaySlider slides={dayList} selectedDay={selectedData.day} handleChangeSelectedDay={value => handleChangeData("day", value)} />
            {selectedData.day && (
              <TimeSlider slides={timeList} selectedTime={selectedData.time} handleChangeSelectedTime={value => handleChangeData("time", value)} />
            )}
          </div>
        </div>
        <div className={styles.session__action}>
          <Button label="Confirm" onClick={handleClick} disabled={!selectedData.day || !selectedData.time} />
        </div>
      </div>
    </div>
  );
};

export default BookSession;
