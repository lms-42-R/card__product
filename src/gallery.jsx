import React from "react";
import styles from "./gallery.module.sass"

function Gallery({ src, alt }) {
  return (
    <div className={styles.blockImg}>
      <img  width="200" height="257" src={src} alt={alt} />
    </div>
  );
}

export default Gallery;
