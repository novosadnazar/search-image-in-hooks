import React from "react";
import style from "./ImageGalleryItem.module.css"; 

export function ImageGalleryItem({webformatURL,largeImageURL,tags,onClick,}) {
  return (
    <li className={style.ImageGalleryItem}>
      <img className={style.ImageGalleryItem_image} src={webformatURL} alt={tags} onClick={() => onClick(largeImageURL, tags)} 
      />
    </li>
  );
}
