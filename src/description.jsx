import React from "react";
import styles from "./description.module.sass"

function Description({ text }) {
  return (
    <div>
      <h2>Описание</h2>
      {text}
      <button className={styles.btnText} type="button">Подробнее</button>
    </div>
  );
}

export default Description;
