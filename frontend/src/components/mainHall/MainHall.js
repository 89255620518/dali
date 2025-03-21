import React, { useEffect, useState } from "react";
import styles from "./MainHall.module.css";
import "../../assets/general-styles/styles.css";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TimePicker } from "@mui/x-date-pickers";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import reserveBackgroundRight from "../../assets/images/menu__hull.png";
import { Button, Container, TextField } from "@mui/material";
import Regsuccessfully from "./regsuccessfully/Regsuccessfully";
import { banquetHullApi } from "../../api/banquetApi";
import dayjs from "dayjs";

const MainReserve = () => {
  const [successCard, setSuccessCard] = useState(false);
  //! предупреждение для поля если она не зопльнено
  const [validationMessage, setValidationMessage] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guestsCount: ""
  });
  //! Молальное окно прошло успешно
  const [sucessCardReserveTable, setSucessCardReserveTable] = useState(false);
  // const [errors, setErrors] = useState({});

  // const handlerReserveTable = () => {
  //   let errorMessages = {};
  //   if (!name.trim()) {
  //     errorMessages = { ...errorMessages, name: "обязательное поле" };
  //   }
  //   if (!phone.trim()) {
  //     errorMessages = { ...errorMessages, phone: "обязательное поле" };
  //   }
  //   if (!date) {
  //     errorMessages = { ...errorMessages, date: "обязательное поле" };
  //   }
  //   if (!time) {
  //     errorMessages = {
  //       ...errorMessages,
  //       time: "Некоректное время: Заведение работает с 11:00 до 3:00",
  //     };
  //   }

  //   if (Number(guestsCount) <= 0 || Number(guestsCount) > maxGuests) {
  //     errorMessages = {
  //       ...errorMessages,
  //       guestsCount: `Введите корректное число гостей (не более ${maxGuests})`,
  //     };
  //   }

  //   if (Object.keys(errorMessages).length > 0) {
  //     setErrors(errorMessages);
  //     return;
  //   }

  //   setSucessCardReserveTable(true);
  //   setTimeout(() => {
  //     setSucessCardReserveTable(false);
  //     setErrors({});
  //   }, 4000);
  // };

  //! ///////////////////////////////////

  //! ///////////////////////////////////
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guestsCount, setGuestsCount] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [optional, setOptional] = useState("");

  const handler = {
    name: (e) => {
      setName(e.target.value);
    },
    phone: (e) => {
      setPhone(e.target.value);
    },
    optional: (e) => {
      setOptional(e.target.value);
    },
    time: (timeValue) => {
      if (timeValue && timeValue["$d"]) {
        const time = dayjs(timeValue["$d"]);
        const startTime = dayjs().hour(23).minute(0); // 23:00 текущего дня
        const endTime = dayjs().add(1, 'day').hour(11).minute(0);

        if (time.isAfter(startTime) || time.isBefore(endTime)) {
          alert("Некорректное время: Заведение работает с 11:00 до 23:00");
          setTime(null); // Сбрасываем значение

        } else {
          const formattedTime = time.format('HH:mm');
          // setTime(timeValue["$d"]);// Сохраняем корректное время
          setTime(formattedTime);
        }
      } else {
        setTime(null); // Если timeValue не валидно, сбрасываем значение
      }
    },

    date: (e) => {
      setDate(`${e["$d"]}`.slice(0, 15));
      console.log(`${e["$d"]}`.slice(4, 15));
    },
    guestsCount: (e) => {
      setGuestsCount(e.target.value);
      console.log(guestsCount);
    },
  };

  const BanquetHallPreOrder = (e) => {
    e.preventDefault();
    let errors = { name: "", phone: "", date: "", time: "", guestsCount: "" };
    if (!name.trim()) {
      errors.name = "Имя - обязательное поле.";
    }
    if (!phone.trim()) {
      errors.phone = "Телефон - обязательное поле.";
    }
    if (!date) {
      errors.date = "Дата - обязательное поле.";
    }
    if (!time) {
      errors.time = "Некорректное время: Заведение работает с 11:00 до 23:00.";
    }

    if (!guestsCount) {
      errors.guestsCount = "Количество гостей - обязательное поле.";
    }

    if (Object.values(errors).some(error => error !== "")) {
      setValidationMessage(errors);
      return;
    }

    const token = localStorage.getItem("token");
    const data = {
      date: date,
      count_people: guestsCount,
      hall: "Зал",
      first_name: name,
      email_user: "---",
      phone: phone,
      additional_services: optional,
    };
    banquetHullApi(token, data)
      .then((data) => {
        setSuccessCard(true);
        setSucessCardReserveTable(true);
      })
      .then(() => {
        setTimeout(() => {
          setSucessCardReserveTable(false);
          setValidationMessage({
            name: "",
            phone: "",
            date: "",
            time: "",
            guestsCount: ""
          });
          // window.location.reload();
        }, 3000);
      })
      .catch((err) => alert(err));

  }

  const guestsCountArr = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
    22, 23, 24, 25, 26, 27, 28, 29, 30,
  ];

  return (
    <>
      <div>
        <div className={styles.backgroundBodyReserve} id="/home#hall">
          <h3 className="title__pages_all">Банкетный зал</h3>
          <Container className={styles.containerHall}>
            <div className={styles.rowHull}>
              <div className={`container__reserve ${styles.containerReserve}`}>
                {/* Дата__и__время */}
                <div className="reserve__title__subtitle">
                  <div className="reserve__subtitle__left__hull">
                    Дата / Время *
                  </div>
                  <div className={styles.InputRowError}>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DemoContainer components={["TimePicker"]}>
                        <DatePicker
                          // !Убрать border у data and time
                          disablePast
                          slotProps={{ textField: { variant: "standard" } }}
                          sx={{
                            width: "94%",
                            svg: { color: "#fff" },
                            input: { color: "#fff" },
                            label: {
                              color: "#fff",
                              fontSize:
                                "calc(15px + 11 * ((100vw - 320px) / (1920 - 320)));",
                              fontFamily: "Lato",
                              marginLeft: "6px",
                              top: "-16px",
                            },
                          }}
                          label="Выбрать дату"
                          variant="standard"
                          onChange={handler.date}
                        />
                        <TimePicker
                          // !Убрать border у data and time
                          slotProps={{ textField: { variant: "standard" } }}
                          sx={{
                            width: "100%",
                            svg: { color: "#fff" },
                            input: { color: "#fff" },
                            label: {
                              color: "#fff",
                              fontSize:
                                "calc(15px + 11 * ((100vw - 320px) / (1920 - 320)));",
                              fontFamily: "Lato",
                              marginLeft: "6px",
                              top: "-16px",
                            },
                          }}
                          label="Выбрать время"
                          ampm={false}
                          onChange={handler.time}
                        />
                      </DemoContainer>
                    </LocalizationProvider>
                    {validationMessage.date && (
                      <div style={{ color: "red" }}>{validationMessage.date}</div>
                    )}
                    {validationMessage.time && (
                      <div style={{ color: "red" }}>{validationMessage.time}</div>
                    )}

                  </div>
                </div>

                {/* Имя *  */}
                <div className="reserve__title__subtitle">
                  <div className="reserve__subtitle__left__hull">Имя *</div>
                  <div className={styles.InputRowError}>
                    <TextField
                      InputProps={{
                        sx: {
                          "& input": {
                            color: "#fff",
                            width: "300px",
                            fontFamily: "Lato",
                          },
                        },
                      }}
                      // autoFocus
                      margin="dense"
                      id="date"
                      placeholder="Ваше Имя *"
                      color="black"
                      variant="standard"
                      onChange={handler.name}
                    />
                    {validationMessage.name && (
                      <div style={{ color: "red" }}>{validationMessage.name}</div>
                    )}
                  </div>
                </div>

                {/* Телефон *  */}
                <div className="reserve__title__subtitle">
                  <div className="reserve__subtitle__left__hull">Телефон *</div>
                  <div className={styles.InputRowError}>
                    <TextField
                      InputProps={{
                        sx: {
                          "& input": {
                            color: "#fff",
                            width: "300px",
                            fontFamily: "Lato",
                          },
                        },
                      }}
                      // autoFocus
                      margin="dense"
                      id="date"
                      placeholder="Ваш Телефон *"
                      color="black"
                      variant="standard"
                      onChange={handler.phone}
                    />
                    {validationMessage.phone && (
                      <div style={{ color: "red" }}>{validationMessage.phone}</div>
                    )}
                  </div>
                </div>

                {/* Чисо гостей   */}
                <div className="reserve__title__subtitle">
                  <div className={styles.SelectReserveSelectRow}>
                    <div className="reserve__subtitle__left__hull">
                      Число гостей *
                    </div>
                    <div className={styles.InputRowError}>
                      <select
                        aria-invalid="false"
                        required
                        className={styles.ReserveOption}
                        onChange={handler.guestsCount}
                      >
                        <option hidden disabled selected>
                          1 - 30
                        </option>
                        {guestsCountArr.map((el) => {
                          return <option value={el}>{`${el}`}</option>;
                        })}
                      </select>
                      {validationMessage.guestsCount && (
                        <div style={{ color: "red" }}>{validationMessage.guestsCount}</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* По желанию  */}
                <div className="reserve__title__subtitle">
                  <div className="reserve__subtitle__left__hull">
                    Комментарий
                  </div>
                  <TextField
                    InputProps={{
                      sx: {
                        "& input": {
                          color: "#fff",
                          width: "300px",
                          fontFamily: "Lato",
                        },
                      },
                    }}
                    // autoFocus
                    margin="dense"
                    id="date"
                    placeholder="По желанию"
                    color="black"
                    variant="standard"
                    onChange={handler.optional}
                  />
                </div>

                {/* Button__Bron */}

                <div className="reserve__buttton">
                  <span id="/home#kalyan"></span>
                  {sucessCardReserveTable ? (
                    <Regsuccessfully />
                  ) : (
                    <button
                      className="reserve__order__button"
                      style={{
                        borderRadius: "20px",
                      }}
                      onClick={BanquetHallPreOrder}
                    >
                      Предзаказ
                    </button>
                  )}
                </div>
              </div>

              {/* Hull__Background__Right */}
              <div className={styles.backgroundHull}>
                <img src={reserveBackgroundRight} alt="Images" />
              </div>
            </div>
          </Container>
        </div >
      </div >
    </>
  );
};

export default MainReserve;
