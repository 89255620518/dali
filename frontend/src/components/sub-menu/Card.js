import React from "react";
import styles from "./CustomSlider.module.css";
import "../../assets/general-styles/styles.css";
import BasketButton from "../basketButton/basketButton";

const Card = ({ elem, settings, Slider, setBasketItems, basketItems }) => {
  return (
    <Slider>
      <div className={styles.CardCarousel}>
        <img
          src={elem.images[0]}
          alt={elem.subtitle}
          className={styles.img}
          style={{ width: "100%", margin: " 0 auto" }}
        />
        <div className="title">{elem.subtitle}</div>
        <div className={styles.BoxWeightSubTitle}>
          <div className="title">{elem.title}</div>
          <span className="weight">{elem.weight}</span>
        </div>
        <div className="btns">
          <p className="price">{elem.price}</p>
          <BasketButton
            elem={elem}
            basketItems={basketItems}
            setBasketItems={setBasketItems}
          />
        </div>
      </div>
    </Slider>
  );
};

export default Card;
