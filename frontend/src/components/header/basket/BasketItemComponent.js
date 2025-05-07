import React, { useEffect, useState } from "react";
import basketApi from "../../../api/basketItemsApi";
import styles from "../Header.module.css";

const BasketItemComponent = ({ product, setBasketItems, basketItems }) => {
  const [productCounts, setProductCounts] = useState(product.count);
  const token = sessionStorage.getItem("auth_token");
  const [showAlert, setShowAlert] = useState(false);
  const [deleted, setDeleted] = useState(false);

  // Проверяем, является ли товар хинкали (по ID или названию)
  const isKhinkali = [82, 174, 81, 83].includes(product.goods.id) ||
    product.goods.title.startsWith("Хинкали");
  const minKhinkaliCount = 5;

  const showMinAlert = () => {
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const handler = {
    delete: () => {
      basketApi
        .delete(product.goods.id, token)
        .then((data) => {
          setDeleted(true);
        })
        .then(() => {
          setBasketItems(basketItems.filter((item) => item !== product));
        });
    },

    increase: () => {
      basketApi
        .countPatch(product.goods.id, token, product.count + 1)
        .then((data) => {
          setProductCounts((prev) => Number(prev) + 1);
        })
        .then(() => {
          const newBasket = basketItems.map((el) => {
            if (el.goods.id === product.goods.id) {
              return { ...el, count: el.count + 1 };
            }
            return el;
          });
          setBasketItems(newBasket);
        })
        .catch((err) => console.log(err));
    },

    decrease: () => {
      // Для хинкали проверяем минимальное количество
      if (isKhinkali && product.count <= minKhinkaliCount) {
        showMinAlert();
        handler.delete();
        return;
      }

      // Для обычных товаров
      if (product.count > 1) {
        basketApi
          .countPatch(product.goods.id, token, product.count - 1)
          .then((data) => {
            setProductCounts((prev) => Number(prev) - 1);
          })
          .then(() => {
            const newBasket = basketItems.map((el) => {
              if (el.goods.id === product.goods.id) {
                return { ...el, count: el.count - 1 };
              }
              return el;
            });
            setBasketItems(newBasket);
          })
          .catch((err) => console.log(err));
      } else {
        handler.delete();
      }
    },
  };

  const imgSrc = product.goods?.images?.[0]?.images;
  const [img, setImg] = useState(imgSrc || '');

  useEffect(() => {
    if (imgSrc && !imgSrc.split("://").includes("http")) {
      setImg(`https://dali-khinkali.ru${imgSrc}`);
    }
  }, [img, imgSrc]);

  return (
    <>
      {!deleted ? (
        <div key={product.goods.id}>
          <div className={styles.productTitlePriceRow}>
            <div className={styles.imgBasket}>
              <img src={img} alt={product.goods.title || 'Product Image'} />
              <div className={styles.titlePrice}>
                <p className={styles.price}>{product.goods.price} руб.</p>
                <div className={styles.cardTitle}>{product.goods.title}</div>
                {isKhinkali && (
                  <div className={styles.minOrderText}>
                    Минимальный заказ: {minKhinkaliCount} шт.
                  </div>
                )}
              </div>
            </div>
            <div className={styles.boxCounter}>
              <button className={styles.decrease} onClick={handler.decrease}>
                -
              </button>
              <span className={styles.countBasket}>{product.count}</span>
              <button className={styles.increase} onClick={handler.increase}>
                +
              </button>
            </div>
          </div>
          <span className={styles.divider}></span>

          {/* Красивый алерт */}
          {showAlert && (
            <div className={styles.alertOverlay}>
              <div className={styles.alertBox}>
                <div className={styles.alertContent}>
                  <span className={styles.alertIcon}>⚠️</span>
                  <p>Минимальное количество хинкали - {minKhinkaliCount} шт. Товар удален из корзины.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </>
  );
};

export default BasketItemComponent;