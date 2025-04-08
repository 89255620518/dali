import React, { useState } from "react";
import axios from "axios";
import AddServices from "../../../assets/img/addServices.png";
import styles from "./AdditionalServices.module.css";
import "../../../assets/general-styles/styles.css";
import Footer from "../../../components/footer/footer";
import Regsuccessfully from "./regsuccessfully/Regsuccessfully";

export default function AdditionalServices() {
  const [successCard, setSuccessCard] = useState(false);
  const token = localStorage.getItem("token");
  const isTokenValid = token && token.length > 5;
  const [comments, setComment] = useState('');

  const services = [
    { title: "Поросенок", price: 3000, id: 183 },
    { title: "Кролик", price: 1500, id: 184 },
    { title: "Индейка", price: 1500, id: 185 },
    { title: "Утка", price: 1500, id: 186 },
    { title: "Гусь", price: 1500, id: 187 },
  ];
  
  const [counters, setCounters] = useState(services.map(() => 0));

  const incrementCounter = (index) => {
    const newCounters = [...counters];
    newCounters[index]++;
    setCounters(newCounters);
  };

  const decrementCounter = (index) => {
    const newCounters = [...counters];
    if (newCounters[index] > 0) {
      newCounters[index]--;
      setCounters(newCounters);
    }
  };

  const getTotal = () => {
    return counters.reduce((total, counter, index) => {
      return total + counter * services[index].price;
    }, 0);
  };

  const getOrderItems = () => {
    return services
      .map((service, index) => ({
        ...service,
        id: service.id,
        count: counters[index],
        total: counters[index] * service.price
      }))
      .filter(item => item.count > 0);
  };

  const createPreorder = async (e) => {
    const orderItems = getOrderItems();
    
    if (orderItems.length === 0) {
      alert("Пожалуйста сначала добавьте услуги!!!");
      return;
    }

    if (!isTokenValid) {
      alert("Пожалуйста зарегистрируйтесь!!");
      return;
    }

    try {
      await axios.post(
        'https://dali-khinkali.ru/api/send-preorder/',
        {
          description: orderItems.map(item => item.title).join(', '),
          goods_id: orderItems.map(item => item.id),
          count_goods: orderItems.map(item => item.count),
          price_goods: orderItems.map(item => item.price),
          comments: comments,
          final_price: getTotal().toString(),
        },
        {
          headers: {
            'Content-Type': 'application/json',
            authorization: `Token ${token}`,
          },
        }
      );
      
      setSuccessCard(true);
      setTimeout(() => {
        setSuccessCard(false);
        setCounters(services.map(() => 0));
        setComment('');
      }, 2500);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <div
        className={styles.containerBackground}
        style={{
          background: `center no-repeat url(${AddServices}) #51413a`,
          backgroundSize: "cover",
        }}
      >
        <div className={styles.ContainerLunchTitle}>
          <div className={styles.LunchTitle}>
            ПРИГОТОВЛЕНИЕ ПРАЗДНИЧНЫХ БЛЮД
          </div>
        </div>
      </div>

      <div className="_container">
        <div className={styles.subTitle}>
          <p className={styles.subTitleP}>
            Наша услуга представляет собой идеальное решение для занятых людей,
            ценящих вкус и качество в каждом приеме пищи, но не имеющих
            достаточно времени на подготовку. Мы замаринуем и приготовим ваше
            мясо на мангале на вертеле с нежностью и вниманием к каждой детали.
            Наши повара - настоящие мастера своего дела!
          </p>
          <div>
            <ul className={styles.AddServicesSelect}>
              {services.map((service, index) => (
                <div className={styles.boxRow} key={service.id}>
                  <div className={styles.rowAddServices}>
                    <li className={styles.serviceNameBox}>
                      {service.title} - {service.price} руб
                    </li>
                    <li className={styles.liCount} style={{ listStyle: "none" }}>
                      <button
                        className={styles.counterDecrement}
                        onClick={() => decrementCounter(index)}
                      >
                        -
                      </button>
                      {counters[index]}
                      <button
                        className={styles.counterIncrement}
                        onClick={() => incrementCounter(index)}
                      >
                        +
                      </button>
                    </li>
                  </div>
                </div>
              ))}
            </ul>

            <hr style={{ border: "1px solid black" }} />
            <div className={styles.totalAddServices}>
              Итог: {getTotal()} руб
            </div>
            <div className={styles.centerTextArea}>
              <textarea
                className={styles.textareaServices}
                name="addServices"
                cols="30"
                rows="10"
                placeholder="Комментарий к заказу"
                value={comments}
                onChange={(e) => setComment(e.target.value)}
              />

              {successCard ? (
                <Regsuccessfully />
              ) : (
                <button
                  className={styles.btnAddServies}
                  onClick={createPreorder}
                >
                  Оформить заказ
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}