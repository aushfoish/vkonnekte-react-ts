import type React from "react";
import styles from "./Spoiler.module.scss";
import type { ButtonHTMLAttributes } from "react";
import { Loader } from "../Loader";

interface SpoilerBtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  onClick: () => void;
  isOpen: boolean;
  ariaControls: string;
  isLoading?: boolean;
}

export const AccountPersonalSpoilerButton = (props: SpoilerBtnProps) => {
  const { children, onClick, isOpen, ariaControls, isLoading, ...otherProps } = props;

  return (
    <button
      className={styles.spoilerBtn}
      onClick={() => onClick()}
      aria-expanded={isOpen}
      aria-controls={ariaControls}
      {...otherProps}
    >
      {isLoading ? (
              <>
                <Loader />
                <span className="visuallyHidden">Загрузка..</span>
              </>
            ) : (
              children
            )}
    </button>
  );
};
