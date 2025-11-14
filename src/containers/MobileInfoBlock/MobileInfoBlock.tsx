import React, { FC } from "react";
import styles from "./MobileInfoBlock.module.scss";
import { ClockIcon } from "@/assets/icons";

const MobileInfoBlock: FC = () => {
  return (
    <div className={styles.block}>
      <div className={styles.block__container}>
        <div className={styles.block__info}>
          <h3 className={styles.block__title}>Cool session</h3>
          <p className={styles.block__text}>Additional type</p>

          <div className={styles.block__time}>
            <ClockIcon />
            <p className={styles.block__text}>30 min</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileInfoBlock;
