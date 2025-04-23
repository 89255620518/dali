// import b from "./Basket.module.scss";
// import h from "./Header.module.scss";

// import { useEffect, useState } from "react";
// import BasketTovar from "./BasketTovar";
// import { userApi } from "../../api/userApi.js";

// import axios from "axios";

// export default function Basket({ basketItems, setBasketItems }) {
//   //
//   const [karzinkaTovar, setkarzinkaTovar] = useState([]);
//   const [oplata, setOplata] = useState("");
//   const [error, setError] = useState("");
//   const [goodDisc, setGoodsDisc] = useState("");
//   const [goodId, setGoodId] = useState([]);
//   const [countGood, setCountGood] = useState([]);
//   const [priceGood, setPriceGood] = useState([]);
//   const [finalPrice, setFinalPrice] = useState("");
//   const [comment, setComment] = useState(""); 
//   const [totalCartPrice, setTotalCartPrice] = useState(0);
//   const [city, setCity] = useState('');
//   const [street, setStreet] = useState('');
//   const [house, setHouse] = useState('');
//   const [entrance, setEntrance] = useState('');
//   const [apartment, setApartment] = useState('');
//   const [userId, setUserId] = useState(0);
//   const [instrumentation, setInstrumentation] = useState(1);
//   const [countInfo, setCountInfo] = useState([]);
//   const [name, setName] = useState("");
//   const [mail, setMail] = useState("");
//   const [delTime, setDelTime] = useState(localStorage.getItem("delTime") || "");
//   const [delTimeSum, setDelTimeSum] = useState(localStorage.getItem("delTimeSum") || "");
//   const [errorMessage, setErrorMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [uData, setUData] = useState({
//     email: "",
//     first_name: "",
//     id: 0,
//     last_name: "",
//     phone: "",
//   });
//   useEffect(() => {
//     axios
//       .get("https://dali-khinkali.ru/api/goods/basket/", {
//         headers: {
//           "content-type": "application/json",
//           authorization: `Token ${sessionStorage.getItem("auth_token")}`,
//         },
//       })
//       .then((data) => {
//         setkarzinkaTovar(data.data);// Логирование данных корзины
//       })
//       .catch(() => setkarzinkaTovar([]));
//   }, []);

//   const getFullAddress = () => {
//     return `${city}, ${street}, д. ${house}${entrance ? ', подъезд ' + entrance : ''}${apartment ? ', кв. ' + apartment : ''}`;
//   };
//   const token = localStorage.getItem("token");
//   useEffect(() => {
//     userId === 0 &&
//       userApi.get(token).then((data) => {
//         setUserId(data.id);
//         setUData(data);
//       });
//   }, [token, uData, userId]);

//   const fetchCartData = async () => {
//     try {
//       const response = await axios.get('https://dali-khinkali.ru/api/shopping_cart/', {
//         headers: {
//           authorization: `Token ${localStorage.getItem("token")}`,
//         },
//       });
//       setkarzinkaTovar(response.data);
//     } catch (error) {
//       console.error("Ошибка при загрузке данных корзины:", error);
//     }
//   };

//   useEffect(() => {
//     fetchCartData();
//   }, []);

//   async function removeBasket(id) {
//     try {
//         const response = await axios.delete(
//             `https://dali-khinkali.ru/api/goods/${id}/shopping_cart/`,
//             {
//                 headers: {
//                     "content-type": "application/json",
//                     authorization: `Token ${localStorage.getItem("token")}`,
//                 },
//             }
//         );

//         // Проверьте, было ли удаление успешным
//         if (response.status === 204) { // 204 No Content указывает на успех
//             setkarzinkaTovar((prevKarzinkaTovar) =>
//                 prevKarzinkaTovar.filter((item) => item.id !== id)
//             );

//             const updatedCountInfo = countInfo.filter(item => item.goods.id !== id);
//             setCountInfo(updatedCountInfo);
//             await fetchCartData();
//         } else {
//             console.error("Не удалось удалить товар из базы данных.");
//         }
        
//     } catch (err) {
//         console.error("Ошибка при удалении товара:", err);
//         // При желании, можно показать сообщение об ошибке пользователю
//     }
//   }

//   // const [delivery_amount, setdelivery_amount] = useState(200);

//   const increaseCount = () => {
//     setInstrumentation(instrumentation + 1);
//   };

//   const decreaseCount = () => {
//     if (instrumentation > 0) {
//       setInstrumentation(instrumentation - 1);
//     }
//   };

//   // Функция для рассчета общей цены корзины
//   const calculateTotalCartPrice = () => {
//     const totalKarzinkaPrice = karzinkaTovar.reduce(
//       (total, item) => total + item.price ,
//       0
//     );
//     const totalCountInfoPrice = countInfo.reduce(
//       (total, item) => total + item.count * item.goods.price,
//       0
//     );
//     return totalKarzinkaPrice + totalCountInfoPrice;
//   };

//   useEffect(() => {
//     setTotalCartPrice(calculateTotalCartPrice());
//   }, [karzinkaTovar, countInfo, setTotalCartPrice]);

//   useEffect(() => {
//     localStorage.setItem("delTime", delTime);
//   }, [delTime]);

//   useEffect(() => {
//     localStorage.setItem("delTimeSum", delTimeSum);
//   }, [delTimeSum]);

//   const handleTimeChange = (event) => {
//     const selectedTime = event.target.value;
//     setDelTimeSum(selectedTime);

//     // Проверка, находится ли время в диапазоне с 23:00 до 11:00
//     const [hours, minutes] = selectedTime.split(":").map(Number);
//     const totalMinutes = hours * 60 + minutes;

//     if (totalMinutes >= 23 * 60 || totalMinutes < 12 * 60) {
//       setErrorMessage("Заведение не работает в это время.");
//     } else {
//       setErrorMessage(""); // Сбросить сообщение об ошибке, если время допустимо
//     }
//   };

//   useEffect(() => {
//     setGoodsDisc(karzinkaTovar.map((el) => el.goods.title));
//     setGoodId(karzinkaTovar.map((el) => el.goods.id));
//     setCountGood(karzinkaTovar.map((el) => el.count));
//     let priceGood = karzinkaTovar.map((el) => el.goods.price * el.count);
//     setPriceGood(priceGood);
//     // let totalPrice = priceGood.reduce((prev, curr) => prev + curr, 0) + 200;
//     let totalPrice = priceGood.reduce((prev, curr) => prev + curr, 0);
//     setFinalPrice(totalPrice);
//   }, [karzinkaTovar]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError('');

//     try {
//       if (!delTimeSum) {
//         setError("Пожалуйста, укажите время доставки");
//         return;
//       }

//       if (!city || !street || !house) {
//         setError("Пожалуйста, заполните все обязательные поля адреса (Город, Улица, Дом)");
//         return;
//       }

//       if (!goodId.length || !countGood.length || !priceGood.length) {
//         setError("Нет товаров в заказе");
//         return;
//       }

//       if (countGood.some(count => isNaN(count) || count <= 0)) {
//           setError("Некорректное количество товаров");
//           return;
//       }
  
//       // Используем логику проверки времени из handleTimeChange
//       const [hours, minutes] = delTimeSum.split(":").map(Number);
//       const totalMinutes = hours * 60 + minutes;
//       if (totalMinutes >= 22 * 60 || totalMinutes < 11 * 60) {
//         setError("Заведение не работает в это время.");
//         return;
//       }

//       const deliveryTime = `${delTime} ${delTimeSum}`;
//       const fullAddress = getFullAddress();

//       await axios.post(
//         'https://dali-khinkali.ru/api/send-order/',
//         {
//           description: goodDisc.join(', '),
//           goods_id: goodId,
//           count_goods: countGood,
//           price_goods: priceGood,
//           comments: comment,
//           address: fullAddress,
//           delivery_time: deliveryTime,
//           final_price: finalPrice,
//         },
//         {
//           headers: {
//             'Content-Type': 'application/json',
//             authorization: `Token ${localStorage.getItem('token')}`,
//           },
//         }
//       );
//       const paymentResponse = await axios.post(
//         'https://dali-khinkali.ru/api/payment/',
//         {
//           service_name: goodDisc.join(', '),
//           num_order: goodId,
//           price: finalPrice
//         },
//         {
//           headers: {
//             authorization: `Token ${localStorage.getItem('token')}`,
//             'Content-Type': 'application/json',
//           },
//         }
//       );

//       await axios.patch(
//         'https://dali-khinkali.ru/api/users/me/',
//         { delivery_address: getFullAddress },
//         {
//           headers: {
//             'Content-Type': 'application/json',
//             authorization: `Token ${localStorage.getItem('token')}`,
//           },
//         }
//       );

//       if (paymentResponse.data.success) {
//         window.location.href = paymentResponse.data.success;
//       }
//     } catch (err) {
//       if (err.response?.status === 400) {
//         setError(err.response.data.error || 'Ошибка при оформлении заказа');
//       } else {
//         setError('Произошла ошибка при обработке заказа. Пожалуйста, попробуйте позже.');
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const currentHour = new Date().getHours();
//   const isNonWorkingHours = currentHour >= 23 || currentHour < 11;

//   return (
//     <>
//       <section className={b.section__basket}>
//         <div className={h.container}>
//           <form className={b.basket} onSubmit={handleSubmit}>
//             <div className={b.basket__item}>
//               <p className={b.basket__item__title}>Личные данные</p>

//               <div className={b.basket__item__form}>
//                 <label className={b.basket__item__form__label}>
//                   <p className={b.basket__item__form__label__text}>
//                     Имя/Фамилия
//                   </p>

//                   <input
//                     type="text"
//                     placeholder="ФИО"
//                     className={b.basket__item__form__label__inp}
//                     value={`${uData.last_name} ${uData.first_name}`}
//                     onChange={(event) => setName(event.target.value)}
//                   />
//                 </label>

//                 <label className={b.basket__item__form__label}>
//                   <p className={b.basket__item__form__label__text}>Почта</p>

//                   <input
//                     type="text"
//                     placeholder="example@mail.ru"
//                     className={b.basket__item__form__label__inp}
//                     value={uData.email}
//                     onChange={(event) => setMail(event.target.value)}
//                   />
//                 </label>

//                 <label className={b.basket__item__form__label}>
//                   <p className={b.basket__item__form__label__text}>Город</p>
//                   <input
//                     type="text"
//                     placeholder="Москва"
//                     className={b.basket__item__form__label__inp}
//                     value={city}
//                     onChange={(event) => setCity(event.target.value)}
//                   />
//                 </label>

//                 <label className={b.basket__item__form__label}>
//                   <p className={b.basket__item__form__label__text}>Улица</p>
//                   <input
//                     type="text"
//                     placeholder="Ленина"
//                     className={b.basket__item__form__label__inp}
//                     value={street}
//                     onChange={(event) => setStreet(event.target.value)}
//                   />
//                 </label>

//                 <label className={b.basket__item__form__label}>
//                   <p className={b.basket__item__form__label__text}>Дом</p>
//                   <input
//                     type="text"
//                     placeholder="14"
//                     className={b.basket__item__form__label__inp}
//                     value={house}
//                     onChange={(event) => setHouse(event.target.value)}
//                   />
//                 </label>

//                 <label className={b.basket__item__form__label}>
//                   <p className={b.basket__item__form__label__text}>Подъезд</p>
//                   <input
//                     type="text"
//                     placeholder="1"
//                     className={b.basket__item__form__label__inp}
//                     value={entrance}
//                     onChange={(event) => setEntrance(event.target.value)}
//                   />
//                 </label>

//                 <label className={b.basket__item__form__label}>
//                   <p className={b.basket__item__form__label__text}>Квартира</p>
//                   <input
//                     type="text"
//                     placeholder="55"
//                     className={b.basket__item__form__label__inp}
//                     value={apartment}
//                     onChange={(event) => setApartment(event.target.value)}
//                   />
//                 </label>

//                 <label className={b.basket__item__form__label}>
//                   <p className={b.basket__item__form__label__text}>Комментарий</p>
//                   <input
//                     type="text"
//                     placeholder="Ваш комментарий"
//                     className={b.basket__item__form__label__inp}
//                     value={comment}
//                     onChange={(event) => setComment(event.target.value)} // Update the comment state
//                   />
//                 </label>

//                 <label className={b.basket__item__form__label}>
//                   <p className={b.basket__item__form__label__text}>
//                     Время доставки
//                   </p>

//                   <select
//                     className={b.basket__item__form__label__select}
//                     value={delTime}
//                     onChange={(event) => setDelTime(event.target.value)}
//                   >
//                     <option value="" disabled hidden>
//                       Выберете
//                     </option>
//                     <option value="Сегодня">Сегодня</option>
//                     <option value="Завтра">Завтра</option>
//                   </select>
//                 </label>

//                 <label className={b.basket__item__form__label}>
//                   <p className={b.basket__item__form__label__text}></p>

//                   <input
//                     type="time"
//                     className={b.basket__item__form__label__time}
//                     value={delTimeSum}
//                     // onChange={(event) => setDelTimeSum(event.target.value)}
//                     onChange={handleTimeChange}
//                   />
//                 </label>
//                 {errorMessage && (
//                   <p style={{ color: "red", marginTop: "5px" }}>{errorMessage}</p>
//                 )}
                

//                 <label className={b.basket__item__form__labelTwo}>
//                   <p className={b.basket__item__form__label__text}>
//                     Способ оплаты
//                   </p>

//                   <div className={b.basket__item__form__labelTwo__fl}>
//                     <select
//                       type="text"
//                       className={b.basket__item__form__label__selectTwo}
//                       value={oplata}
//                       onChange={(event) => setOplata(event.target.value)}
//                     >
//                       <option value="Оптала онлайн">Оплата онлайн</option>
//                     </select>
//                   </div>
//                 </label>
//               </div>
//             </div>

//             <div className={b.basket__item}>
//               <p className={b.basket__item__title}>Ваш заказ</p>

//               <div className={b.basket__item__formTwo}>
//                 <div className={b.basket__item__map}>
//                   {karzinkaTovar?.length === 0 ? (
//                     <p className={b.basket__item__map__text}>
//                       Пока что нет выбранных товаров.
//                     </p>
//                   ) : (
//                     karzinkaTovar.map((info, index) => {
//                       return (
//                         <BasketTovar
//                           countInfo={countInfo}
//                           setCountInfo={setCountInfo}
//                           {...info}
//                           basketItems={basketItems}
//                           setBasketItems={setBasketItems}
//                           setkarzinkaTovar={setkarzinkaTovar}
//                           removeBasket={removeBasket}
//                           karzinkaTovar={karzinkaTovar}
//                           setTotalCartPrice={setTotalCartPrice}
//                           key={info.id}
//                         />
//                       );
//                     })
//                   )}
//                 </div>

//                 <div className={b.basket__item__pribor}>
//                   <p className={b.basket__item__pribor__title}>Приборы</p>

//                   <div className={h.nav__kar__item__fun}>
//                     <div
//                       className={h.nav__kar__item__fun__add}
//                       onClick={decreaseCount}
//                     >
//                       -
//                     </div>

//                     <h3>{instrumentation}</h3>

//                     <div
//                       className={h.nav__kar__item__fun__add}
//                       onClick={increaseCount}
//                     >
//                       +
//                     </div>
//                   </div>
//                 </div>

//                 {/* <div className={b.basket__item__priborTwo}>
//                   <p className={b.basket__item__pribor__title}>Доставка</p>

//                   <p className={b.basket__item__pribor__title}>
//                     {delivery_amount} руб.
//                   </p>
//                 </div> */}

//                 <div className={b.basket__item__footer}>
//                   <p className={b.basket__item__footer__price}>
//                     {totalCartPrice} руб.
//                   </p>
//                   {/* <button
//                     className={b.basket__item__footer__button}
//                     onClick={handleSubmit}
//                   >
//                     Оформить заказ
//                   </button> */}
//                   <button 
//                     className={b.basket__item__footer__button} 
//                     type="submit"
//                     // onClick={handleSubmit}
//                     disabled={isLoading || karzinkaTovar.length === 0 || isNonWorkingHours}
//                   >
//                     {isLoading ? 'Обработка...' : 
//                       isNonWorkingHours 
//                         ? 'Заказ можно оформить с 11:00 до 22:00' 
//                         : 'Оформить'
//                     }
//                   </button>
//                 </div>
//                 <div
//                   style={{
//                     width: "100%",
//                     display: "flex",
//                     justifyContent: "end",
//                     padding: "10px",
//                   }}
//                 >
//                   {error && (
//                     <p
//                       style={{
//                         color: "red",
//                         fontSize: "16px",
//                         padding: "0 15px",
//                       }}
//                     >
//                       {error}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </form>
//         </div>
//       </section>
//     </>
//   );
// }
import b from "./Basket.module.scss";
import h from "./Header.module.scss";

import { useEffect, useState } from "react";
import BasketTovar from "./BasketTovar";
import { userApi } from "../../api/userApi.js";

import axios from "axios";

export default function Basket({ basketItems, setBasketItems }) {
  const [karzinkaTovar, setkarzinkaTovar] = useState([]);
  const [oplata, setOplata] = useState("");
  const [error, setError] = useState("");
  const [goodDisc, setGoodsDisc] = useState("");
  const [goodId, setGoodId] = useState([]);
  const [countGood, setCountGood] = useState([]);
  const [priceGood, setPriceGood] = useState([]);
  const [finalPrice, setFinalPrice] = useState("");
  const [comment, setComment] = useState(""); 
  const [totalCartPrice, setTotalCartPrice] = useState(0);
  const [city, setCity] = useState('');
  const [street, setStreet] = useState('');
  const [house, setHouse] = useState('');
  const [entrance, setEntrance] = useState('');
  const [apartment, setApartment] = useState('');
  const [userId, setUserId] = useState(0);
  const [instrumentation, setInstrumentation] = useState(1);
  const [countInfo, setCountInfo] = useState([]);
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [delTime, setDelTime] = useState(localStorage.getItem("delTime") || "");
  const [delTimeSum, setDelTimeSum] = useState(localStorage.getItem("delTimeSum") || "");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [uData, setUData] = useState({
    email: "",
    first_name: "",
    id: 0,
    last_name: "",
    phone: "",
  });

  useEffect(() => {
    axios
      .get("https://dali-khinkali.ru/api/goods/basket/", {
        headers: {
          "content-type": "application/json",
          authorization: `Token ${sessionStorage.getItem("auth_token")}`,
        },
      })
      .then((data) => {
        setkarzinkaTovar(data.data);
      })
      .catch(() => setkarzinkaTovar([]));
  }, []);

  const getFullAddress = () => {
    return `${city}, ${street}, д. ${house}${entrance ? ', подъезд ' + entrance : ''}${apartment ? ', кв. ' + apartment : ''}`;
  };

  const token = localStorage.getItem("token");
  useEffect(() => {
    userId === 0 &&
      userApi.get(token).then((data) => {
        setUserId(data.id);
        setUData(data);
      });
  }, [token, uData, userId]);

  const fetchCartData = async () => {
    try {
      const response = await axios.get('https://dali-khinkali.ru/api/shopping_cart/', {
        headers: {
          authorization: `Token ${localStorage.getItem("token")}`,
        },
      });
      setkarzinkaTovar(response.data);
    } catch (error) {
      console.error("Ошибка при загрузке данных корзины:", error);
    }
  };

  useEffect(() => {
    fetchCartData();
  }, []);

  async function removeBasket(id) {
    try {
      const response = await axios.delete(
        `https://dali-khinkali.ru/api/goods/${id}/shopping_cart/`,
        {
          headers: {
            "content-type": "application/json",
            authorization: `Token ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 204) {
        setkarzinkaTovar((prevKarzinkaTovar) =>
          prevKarzinkaTovar.filter((item) => item.id !== id)
        );

        const updatedCountInfo = countInfo.filter(item => item.goods.id !== id);
        setCountInfo(updatedCountInfo);
        await fetchCartData();
      } else {
        console.error("Не удалось удалить товар из базы данных.");
      }
    } catch (err) {
      console.error("Ошибка при удалении товара:", err);
    }
  }

  const increaseCount = () => {
    setInstrumentation(instrumentation + 1);
  };

  const decreaseCount = () => {
    if (instrumentation > 0) {
      setInstrumentation(instrumentation - 1);
    }
  };

  const calculateTotalCartPrice = () => {
    const totalKarzinkaPrice = karzinkaTovar.reduce(
      (total, item) => total + item.price,
      0
    );
    const totalCountInfoPrice = countInfo.reduce(
      (total, item) => total + item.count * item.goods.price,
      0
    );
    return totalKarzinkaPrice + totalCountInfoPrice;
  };

  useEffect(() => {
    setTotalCartPrice(calculateTotalCartPrice());
  }, [karzinkaTovar, countInfo, setTotalCartPrice]);

  useEffect(() => {
    localStorage.setItem("delTime", delTime);
  }, [delTime]);

  useEffect(() => {
    localStorage.setItem("delTimeSum", delTimeSum);
  }, [delTimeSum]);

  const getMinTime = () => {
    if (delTime !== "Сегодня") return undefined;
    
    const now = new Date();
    now.setHours(now.getHours() + 1);
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const handleTimeChange = (event) => {
    const selectedTime = event.target.value;
    setDelTimeSum(selectedTime);

    // Проверка рабочего времени (11:00-22:00)
    const [hours, minutes] = selectedTime.split(":").map(Number);
    const totalMinutes = hours * 60 + minutes;

    if (totalMinutes >= 23 * 60 || totalMinutes < 12 * 60) {
      setErrorMessage("время доставки (11:00-23:00).");
      return;
    }

    // Проверка минимального времени для доставки сегодня
    if (delTime === "Сегодня") {
      const now = new Date();
      const currentHours = now.getHours();
      const currentMinutes = now.getMinutes();
      const currentTotalMinutes = currentHours * 60 + currentMinutes;
      
      const minDeliveryTime = currentTotalMinutes + 60;
      
      if (totalMinutes < minDeliveryTime) {
        const minHours = Math.floor(minDeliveryTime / 60);
        const minMins = minDeliveryTime % 60;
        setErrorMessage(`Минимальное время доставки (через 60 минут) - ${minHours}:${minMins < 10 ? '0' : ''}${minMins}`);
        return;
      }
    }

    setErrorMessage("");
  };

  useEffect(() => {
    setGoodsDisc(karzinkaTovar.map((el) => el.goods.title));
    setGoodId(karzinkaTovar.map((el) => el.goods.id));
    setCountGood(karzinkaTovar.map((el) => el.count));
    let priceGood = karzinkaTovar.map((el) => el.goods.price * el.count);
    setPriceGood(priceGood);
    let totalPrice = priceGood.reduce((prev, curr) => prev + curr, 0);
    setFinalPrice(totalPrice);
  }, [karzinkaTovar]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (!delTimeSum) {
        setError("Пожалуйста, укажите время доставки");
        return;
      }

      if (!city || !street || !house) {
        setError("Пожалуйста, заполните все обязательные поля адреса (Город, Улица, Дом)");
        return;
      }

      if (!goodId.length || !countGood.length || !priceGood.length) {
        setError("Нет товаров в заказе");
        return;
      }

      if (countGood.some(count => isNaN(count) || count <= 0)) {
        setError("Некорректное количество товаров");
        return;
      }

      // Проверка времени доставки
      if (errorMessage) {
        setError(errorMessage);
        return;
      }

      const deliveryTime = `${delTime} ${delTimeSum}`;
      const fullAddress = getFullAddress();

      await axios.post(
        'https://dali-khinkali.ru/api/send-order/',
        {
          description: goodDisc.join(', '),
          goods_id: goodId,
          count_goods: countGood,
          price_goods: priceGood,
          comments: comment,
          address: fullAddress,
          delivery_time: deliveryTime,
          final_price: finalPrice,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            authorization: `Token ${localStorage.getItem('token')}`,
          },
        }
      );

      const paymentResponse = await axios.post(
        'https://dali-khinkali.ru/api/payment/',
        {
          service_name: goodDisc.join(', '),
          num_order: goodId,
          price: finalPrice
        },
        {
          headers: {
            authorization: `Token ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json',
          },
        }
      );

      await axios.patch(
        'https://dali-khinkali.ru/api/users/me/',
        { delivery_address: getFullAddress },
        {
          headers: {
            'Content-Type': 'application/json',
            authorization: `Token ${localStorage.getItem('token')}`,
          },
        }
      );

      if (paymentResponse.data.success) {
        window.location.href = paymentResponse.data.success;
      }
    } catch (err) {
      if (err.response?.status === 400) {
        setError(err.response.data.error || 'Ошибка при оформлении заказа');
      } else {
        setError('Произошла ошибка при обработке заказа. Пожалуйста, попробуйте позже.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const currentHour = new Date().getHours();
  const isNonWorkingHours = currentHour >= 22 || currentHour < 11;

  return (
    <>
      <section className={b.section__basket}>
        <div className={h.container}>
          <form className={b.basket} onSubmit={handleSubmit}>
            <div className={b.basket__item}>
              <p className={b.basket__item__title}>Личные данные</p>

              <div className={b.basket__item__form}>
                <label className={b.basket__item__form__label}>
                  <p className={b.basket__item__form__label__text}>
                    Имя/Фамилия
                  </p>
                  <input
                    type="text"
                    placeholder="ФИО"
                    className={b.basket__item__form__label__inp}
                    value={`${uData.last_name} ${uData.first_name}`}
                    onChange={(event) => setName(event.target.value)}
                  />
                </label>

                <label className={b.basket__item__form__label}>
                  <p className={b.basket__item__form__label__text}>Почта</p>
                  <input
                    type="text"
                    placeholder="example@mail.ru"
                    className={b.basket__item__form__label__inp}
                    value={uData.email}
                    onChange={(event) => setMail(event.target.value)}
                  />
                </label>

                <label className={b.basket__item__form__label}>
                  <p className={b.basket__item__form__label__text}>Город</p>
                  <input
                    type="text"
                    placeholder="Москва"
                    className={b.basket__item__form__label__inp}
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                  />
                </label>

                <label className={b.basket__item__form__label}>
                  <p className={b.basket__item__form__label__text}>Улица</p>
                  <input
                    type="text"
                    placeholder="Ленина"
                    className={b.basket__item__form__label__inp}
                    value={street}
                    onChange={(event) => setStreet(event.target.value)}
                  />
                </label>

                <label className={b.basket__item__form__label}>
                  <p className={b.basket__item__form__label__text}>Дом</p>
                  <input
                    type="text"
                    placeholder="14"
                    className={b.basket__item__form__label__inp}
                    value={house}
                    onChange={(event) => setHouse(event.target.value)}
                  />
                </label>

                <label className={b.basket__item__form__label}>
                  <p className={b.basket__item__form__label__text}>Подъезд</p>
                  <input
                    type="text"
                    placeholder="1"
                    className={b.basket__item__form__label__inp}
                    value={entrance}
                    onChange={(event) => setEntrance(event.target.value)}
                  />
                </label>

                <label className={b.basket__item__form__label}>
                  <p className={b.basket__item__form__label__text}>Квартира</p>
                  <input
                    type="text"
                    placeholder="55"
                    className={b.basket__item__form__label__inp}
                    value={apartment}
                    onChange={(event) => setApartment(event.target.value)}
                  />
                </label>

                <label className={b.basket__item__form__label}>
                  <p className={b.basket__item__form__label__text}>Комментарий</p>
                  <input
                    type="text"
                    placeholder="Ваш комментарий"
                    className={b.basket__item__form__label__inp}
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                  />
                </label>

                <label className={b.basket__item__form__label}>
                  <p className={b.basket__item__form__label__text}>
                    Время доставки
                  </p>
                  <select
                    className={b.basket__item__form__label__select}
                    value={delTime}
                    onChange={(event) => setDelTime(event.target.value)}
                  >
                    <option value="" disabled hidden>
                      Выберете
                    </option>
                    <option value="Сегодня">Сегодня</option>
                    <option value="Завтра">Завтра</option>
                  </select>
                </label>

                <label className={b.basket__item__form__label}>
                  <p className={b.basket__item__form__label__text}></p>
                  <input
                    type="time"
                    className={b.basket__item__form__label__time}
                    value={delTimeSum}
                    onChange={handleTimeChange}
                    min={getMinTime()}
                  />
                </label>
                {errorMessage && (
                  <p style={{ color: "red", marginTop: "5px" }}>{errorMessage}</p>
                )}

                <label className={b.basket__item__form__labelTwo}>
                  <p className={b.basket__item__form__label__text}>
                    Способ оплаты
                  </p>
                  <div className={b.basket__item__form__labelTwo__fl}>
                    <select
                      type="text"
                      className={b.basket__item__form__label__selectTwo}
                      value={oplata}
                      onChange={(event) => setOplata(event.target.value)}
                    >
                      <option value="Оптала онлайн">Оплата онлайн</option>
                    </select>
                  </div>
                </label>
              </div>
            </div>

            <div className={b.basket__item}>
              <p className={b.basket__item__title}>Ваш заказ</p>

              <div className={b.basket__item__formTwo}>
                <div className={b.basket__item__map}>
                  {karzinkaTovar?.length === 0 ? (
                    <p className={b.basket__item__map__text}>
                      Пока что нет выбранных товаров.
                    </p>
                  ) : (
                    karzinkaTovar.map((info, index) => {
                      return (
                        <BasketTovar
                          countInfo={countInfo}
                          setCountInfo={setCountInfo}
                          {...info}
                          basketItems={basketItems}
                          setBasketItems={setBasketItems}
                          setkarzinkaTovar={setkarzinkaTovar}
                          removeBasket={removeBasket}
                          karzinkaTovar={karzinkaTovar}
                          setTotalCartPrice={setTotalCartPrice}
                          key={info.id}
                        />
                      );
                    })
                  )}
                </div>

                <div className={b.basket__item__pribor}>
                  <p className={b.basket__item__pribor__title}>Приборы</p>
                  <div className={h.nav__kar__item__fun}>
                    <div
                      className={h.nav__kar__item__fun__add}
                      onClick={decreaseCount}
                    >
                      -
                    </div>
                    <h3>{instrumentation}</h3>
                    <div
                      className={h.nav__kar__item__fun__add}
                      onClick={increaseCount}
                    >
                      +
                    </div>
                  </div>
                </div>

                <div className={b.basket__item__footer}>
                  <p className={b.basket__item__footer__price}>
                    {totalCartPrice} руб.
                  </p>
                  <button 
                    className={b.basket__item__footer__button} 
                    type="submit"
                    disabled={isLoading || karzinkaTovar.length === 0 || isNonWorkingHours}
                  >
                    {isLoading ? 'Обработка...' : 
                      isNonWorkingHours 
                        ? 'Заказ можно оформить с 11:00 до 22:00' 
                        : 'Оформить'
                    }
                  </button>
                </div>
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "end",
                    padding: "10px",
                  }}
                >
                  {error && (
                    <p
                      style={{
                        color: "red",
                        fontSize: "16px",
                        padding: "0 15px",
                      }}
                    >
                      {error}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}