import React from "react";
import style from "./Button.module.css";

export function Button({ onClick }) {
  return (
    <button type="button" className={style.Button} onClick={onClick}>
      Load More
    </button>
  );
}
