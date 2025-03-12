import React from "react";
import styles from "./Salat.module.css";
import "../../../assets/general-styles/styles.css";
import BasketButton from "../../../components/basketButton/basketButton";




const Card = ({ elem, basketItems, setBasketItems }) => {
<<<<<<< HEAD

=======
  const [add, setAdd] = useState(false);
  const token = localStorage.getItem("token");

  function addToCart() {
    const token = sessionStorage.getItem("auth_token");

    const res = axios
      .post(
        `https://dali-khinkali.ru/api/goods/${Number(elem.id)}/shopping_cart/`,
        null,
        {
          headers: {
            authorization: `Token ${token}`,
          },
        }
      )
      .then((data) => {
        console.log(data);
        setBasketItems([
          ...basketItems,
          { goods: { ...elem, ...elem.all }, count: 1 },
        ]);
      })
      .catch((err) => console.log(err));

    setAdd(true);
  }
>>>>>>> 5e8094a802c2cdf3d90c666366f40c3051ac3cb2
  return (
    <div className="CardContainer">
      <div className={styles.cardSalat} key={elem.id}>
        {/* {console.log(elem)} */}
        <div className="ImgField imgBeverage">
          <img className="image hoverBeverage" src={elem.src} alt={elem.title} />
        </div>
        <div className="cardTitle">{elem.title}</div>
        <div className={styles.BoxWeightSubTitle}>
          <div className="title">{elem.subtitle}</div>
          <span className="weight">{elem.weight}г</span>
        </div>
        <div className="btns">
          <p className="price">{elem.price} руб.</p>
          <BasketButton
            elem={elem}
            basketItems={basketItems}
            setBasketItems={setBasketItems}
          />
        </div>
      </div>
    </div>
  );
};

export default Card;
