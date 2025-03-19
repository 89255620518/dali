import TimeBackgroundLunch from "../../../assets/img/TimeBackgroundLunch.png";
import styles from "./Business-lunch.module.css";
import "../../../assets/general-styles/styles.css";
import Footer from "../../../components/footer/footer";
import Card from "./Card";
import { useEffect, useState } from "react";
import { categoriesApi } from "../../../api/categories";
import { Helmet } from "react-helmet";

export default function Businesslunch({ basketItems, setBasketItems }) {
  const [usableBL, setUseableBL] = useState([]);

  useEffect(() => {
    categoriesApi.getBuisnessLunch().then((data) => {
      setUseableBL(
        data.map((el) => {
          return {
            id: el.id,
            src: el.images[0]?.images,
            title: el.title,
            subtitle: el.description,
            weight: el.weight,
            price: el.price,
            all: { ...el },
          };
        })
      );
    });
  }, []);

  return (
    <>
      <div
        className={styles.containerBackground}
        style={{
          background: `no-repeat url(${TimeBackgroundLunch})`,
          width: "100%",
          height: "100%",
          backgroundSize: "cover",
        }}
      >
        <Helmet>
          <title>Дали-Хинкали бизнес-ланч грузинской кухни </title>
          <meta name="description" content="Бизнес-ланч от 250р в Дали-Хинкали позволяет сэкономить время и деньги, не жертвуя качеством." />
        </Helmet>
        <div className={styles.ContainerLunchTitle}>
          <div className={styles.LunchTime}>
            Ежедневно
            <br />с 11:30 до 16:00
          </div>
        </div>
      </div>
      <div className="_container">
        <div className={styles.content}>
          <div className={styles.containerCardSalats}>
            {usableBL.map((elem) => (
              <Card
                elem={elem}
                basketItems={basketItems}
                setBasketItems={setBasketItems}
                key={elem.id}
              />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
/*
 */
