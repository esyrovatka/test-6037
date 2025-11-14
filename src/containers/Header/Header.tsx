import React, { FC } from "react";
import styles from "./Header.module.scss";

const Header: FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <h2 className={styles.header__title}> 6037 Venture Partnership</h2>
      </div>
    </header>
  );
};

export default Header;
