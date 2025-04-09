import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";
import banks from '../footer/vozvrat/img/HorizontalLogos.9c850e744db952adc611.png'
import vkIcon from '../footer/vozvrat/img/vk.svg';
import rutube from '../footer/vozvrat/img/rutube.svg';
import rrIcon from '../footer/vozvrat/img/rr.svg';



import Grid from "@mui/material/Grid";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PhoneEnabledIcon from "@mui/icons-material/PhoneEnabled";
import PlaceIcon from "@mui/icons-material/Place";
import telegram from './vozvrat/img/telegram.svg';
import FooterLogo from "../../assets/img/footer-logo.png";
import Image1 from "../../assets/img/image-1.png";
import Image2 from "../../assets/img/image-2.png";
import Image3 from "../../assets/img/image-3.png";
// import Image4 from "../../assets/img/image-4.png";
import Image5 from "../../assets/img/image-5.png";
import Image6 from "../../assets/img/image-6.png";
import Image7 from "../../assets/img/image-7.png";
import Image8 from "../../assets/img/tyteda.png";
import Image9 from "../../assets/img/poyu.png";
// import Image10 from "../../assets/img/image-10.png";
import Image11 from "../../assets/img/image-11.png";
import Image12 from "../../assets/img/image-12.png";
import Image13 from "../../assets/img/image-9.png";
// import PeyKiperr from "../../assets/img/PeyKiper.svg";

function Footer() {
  const images = [
    { src: Image1, link: "https://frantsuz-club.ru/" },
    { src: Image2, link: "https://comicadze.ru/" },
    { src: Image3, link: "https://corp-pitanie.tyteda.ru/" },
    // { src: Image4, link: "#" },
    { src: Image5, link: "https://xn--80aamqmn7eb2e.xn--p1ai/" },
    { src: Image6, link: "http://frantsuz-shop.ru/" },
    { src: Image7, link: "https://pominki-dostavka.ru/" },
    { src: Image8, link: "https://tyteda.ru/" },
    { src: Image9, link: "https://poyuvsegda.ru" },
    // { src: Image10, link: "#" },
    { src: Image11, link: "https://reiting.moscow/" },
    { src: Image12, link: "https://frantsuz.ru/" },
    { src: Image13, link: "https://wetop.ru/" },
  ];

  return (
    <footer className="footer" id="/home#contacts">
      <div className="footer__wrapper wrapper">
        <div className="footer__body">
          <div className="footer__body_links">
            <Link to={"/"}>
              <img
                src={FooterLogo}
                className="footer__logo-image"
                alt="footer-logo"
                style={{ width: "230px" }}
              />
            </Link>

            <div className="forPay">
              <Link className="footer__copy-center-item__Link" to={"/payRull"}>
                Правила оплаты
              </Link>
              <Link className="footer__copy-center-item__Link" to={"/payInfo"}>
                Оплата
              </Link>
              <Link className="footer__copy-center-item__Link" to={"/vozvrat"}>
                Возврат
              </Link>
            </div>

            <div className="footer__body_banks">
              {/* <div className="footer__body_banks_imgs">
                <img src={paykeeper} className="footer__body_banks_img" alt="paykeeper" />
              </div>

              <div className="footer__body_banks_imgs">
                <img src={visa} className="footer__body_banks_img" alt="visa" />
              </div>

              <div className="footer__body_banks_imgs">
                <img src={masterCard} className="footer__body_banks_img" alt="masterCard" />
              </div>

              <div className="footer__body_banks_imgs">
                <img src={mir} className="footer__body_banks_img" alt="mir" />
              </div> */}
              <div className="footer__body_banks_imgs">
                <img src={banks} className="footer__body_banks_img" alt="paykeeper" />
              </div>

            </div>
          </div>
          {/* <img className="PeyKiperImages" src={PeyKiperr} alt="" /> */}

          <div className="footer__columns">
            <div className="footer__column-contacts">
              <div className="footer__column-title">Контакты</div>
              <div className="footer__column-workingMode">
                <div className="footer__column-workingMode-icon contacts-icon contacts-icons">
                  <AccessTimeIcon fontSize="medium" />
                  Режим работы: <br />
                  с 11:00 до 23:00 <br />
                  ежедневно без выходных
                </div>
                <Link
                  className='footer__info_item_mail_text'
                  to="https://t.me/dali_hinkali/" target="_blank"
                  rel="noreferrer">
                  <img src={telegram} alt="svg" />
                </Link>

                {/* <Link
                  className='footer__info_item_mail_text'
                  to="https://t.me/dali_hinkali/" target="_blank"
                  rel="noreferrer">
                  <img src={whatsapp} alt="svg" />
                </Link> */}
              </div>

              <div className="footer__column-address lato-semibold">
                <div className="footer__column-address-icon contacts-icon">
                  <PlaceIcon fontSize="medium" />
                </div>
                {" "}
                ул. Ленина, 36А Орехово-Зуево, Московская обл.
              </div>
              <a href="mailto:info@dali-khinkali.ru" target="_blank"
                rel="noreferrer" className="footer__column-address lato-semibold">
                <div className="footer__column-address-icon contacts-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="35"
                    height="35"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="feather feather-mail"
                  >
                    <path d="M22 4H2c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z" />
                    <path d="M22 6l-10 7L2 6" />
                  </svg>
                </div>
                {" "}
                info@dali-khinkali.ru
              </a>

              <a
                className="footer__column-phone lato-semibold"
                href="tel:+79680915551"
              >
                <div className="footer__column-phone-icon contacts-icon">
                  <PhoneEnabledIcon fontSize="medium" />
                </div>
                {" "}
                +7 (968) 091-55-51{" "}
              </a>

              <a
                className="footer__column-phone lato-semibold"
                href="tel:+79680915551"
              >
                <div className="footer__column-phone-icon contacts-icon">
                  <PhoneEnabledIcon fontSize="medium" />
                </div>
                {" "}
                +7 (968) 091-55-52{" "}
              </a>

              <div className="footer__info_item_mail">
                <Link
                  className="footer__info_item_mail_texts"
                  to="https://vk.com/dali_hinkali/" target="_blank"
                  rel="noreferrer">
                  <img src={vkIcon} alt="svg" />
                </Link>

                <Link
                  className="footer__info_item_mail_texts"
                  to="https://rutube.ru/channel/60860525/" target="_blank"
                  rel="noreferrer">
                  <img src={rutube} alt="svg" />
                </Link>

                {/* <Link
                  className="footer__info_item_mail_text"
                  to="https://dali-khinkali.ru/" target="_blank"
                  rel="noreferrer">
                  <img src={rrIcon} alt="svg" />
                </Link> */}

                {/* <Link
                    className={f.footer__info_item_mail_text}
                    to="https://tyteda.ru/" target="_blank"
                    rel="noreferrer">
                      <img src={tiktokIcon} alt="svg" />
                  </Link> */}
              </div>


            </div>
            <div className="footer__column-projects">
              <div className="footer__column-title">Наши проекты</div>
              <div className="footer__column-projects-items">
                <Grid
                  container
                  direction="row"
                  rowSpacing={{ xs: 5, md: 3 }}
                  spacing={{ xs: 3 }}
                >
                  {images.map((imageData, index) => (
                    <Grid item xs={6} sm={6} md={4} lg={3} key={index}>
                      <div className="footer__column-projects-item">
                        <Link to={imageData.link} target="_blank">
                          <img
                            src={imageData.src}
                            className="footer__column-projects-item-image"
                            alt="item-logo"
                          />
                        </Link>
                      </div>
                    </Grid>
                  ))}
                </Grid>
              </div>
            </div>
          </div>
          <div className="footer__copy">
            <div className="footer__copy-item">
              ИП Авалян В. Г. <br />
              ИНН: 502807103555
            </div>
            <div className="footer__copy-center">
              <div className="footer__copy-center-item">
                © Все права защищены
              </div>
              <div className="footer__copy-item">
                Сделано WeTop digital agency 2023
              </div>
              <Link
                to="/PrivacyPolicy#privacyPolicy"
                className="footer__copy-center-item__Link"
                style={{ marginTop: 0 }}
              >
                Политика конфиденциальности
              </Link>
              <div className="footer__copy-center-item">
                Не явяляется публичной офертой
              </div>
            </div>

          </div>
        </div>
      </div>
    </footer >
  );
}

export default Footer;
