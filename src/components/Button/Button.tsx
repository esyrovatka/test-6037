import React, { ButtonHTMLAttributes, FC } from "react";

import styles from "./Button.module.scss";
interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

const Button: FC<IButtonProps> = ({ label, ...props }) => {
  return (
    <button className={styles.btn} type={props?.type ?? "button"} {...props}>
      {label}
    </button>
  );
};

export default Button;
