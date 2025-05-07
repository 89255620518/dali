import styless from './basketButton.module.css';
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../assets/general-styles/styles.css";

const BasketButton = ({ elem, basketItems = [], setBasketItems }) => {
    const [add, setAdd] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const token = localStorage.getItem("token");
    const isTokenValid = token && token.length > 5;
    const currentItem = basketItems.find(item => item.goods.id === elem.id);
    const currentCount = currentItem ? currentItem.count : 0;

    // Проверяем, является ли товар хинкали (по ID или названию)
    const isKhinkali = [82, 174, 81, 83].includes(elem.id) || elem.title.startsWith("Хинкали");
    const minKhinkaliCount = 5; // Минимальное количество для хинкали

    useEffect(() => {
        const updateCartOnServer = async () => {
            if (currentCount > 0) {
                try {
                    await axios.patch(
                        `https://dali-khinkali.ru/api/goods/${Number(elem.id)}/shopping_cart/`,
                        { count: currentCount },
                        {
                            headers: {
                                authorization: `Token ${token}`,
                            },
                        }
                    );
                } catch (err) {
                    console.log(err);
                }
            }
        };

        updateCartOnServer();
    }, [currentCount, elem.id, token]);

    const showMinAlert = () => {
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 3000);
    };

    const removeFromCart = async () => {
        setBasketItems(prev => prev.filter(item => item.goods.id !== elem.id));

        try {
            await axios.delete(
                `https://dali-khinkali.ru/api/goods/${Number(elem.id)}/shopping_cart/`,
                {
                    headers: {
                        authorization: `Token ${token}`,
                    },
                }
            );
        } catch (err) {
            console.log(err);
        }
    };

    const addToCart = async () => {
        if (!isTokenValid) {
            alert("Пожалуйста зарегистрируйтесь!!");
            return;
        }

        const isInBasket = basketItems.some(item => item.goods.id === elem.id);
        const initialCount = isKhinkali ? minKhinkaliCount : 1;

        try {
            await axios.post(
                `https://dali-khinkali.ru/api/goods/${Number(elem.id)}/shopping_cart/`,
                { count: isInBasket ? currentCount + 1 : initialCount },
                {
                    headers: {
                        authorization: `Token ${token}`,
                    },
                }
            );
            setBasketItems(prev => {
                const existingItem = prev.find(item => item.goods.id === elem.id);

                if (existingItem) {
                    return prev.map(item =>
                        item.goods.id === elem.id ? { ...item, count: item.count + 1 } : item
                    );
                } else {
                    return [...prev, { goods: { ...elem, ...elem.all }, count: initialCount }];
                }
            });
        } catch (err) {
            console.log(err);
        }
    };

    const decreaseItemCount = async () => {
        if (isKhinkali && currentCount <= minKhinkaliCount) {
            showMinAlert();
            removeFromCart()
            return;
        }

        if (currentCount > 1) {
            setBasketItems(prev => prev.map(item =>
                item.goods.id === elem.id ? { ...item, count: item.count - 1 } : item
            ));

            try {
                await axios.patch(
                    `https://dali-khinkali.ru/api/goods/${Number(elem.id)}/shopping_cart/`,
                    { count: -1 },
                    {
                        headers: {
                            authorization: `Token ${token}`,
                        },
                    }
                );
            } catch (err) {
                console.log(err);
            }
        } else {
            setBasketItems(prev => prev.filter(item => item.goods.id !== elem.id));

            try {
                await axios.delete(
                    `https://dali-khinkali.ru/api/goods/${Number(elem.id)}/shopping_cart/`,
                    {
                        headers: {
                            authorization: `Token ${token}`,
                        },
                    }
                );
            } catch (err) {
                console.log(err);
            }
        }
    };

    const increaseItemCount = async () => {
        setBasketItems(prev => prev.map(item =>
            item.goods.id === elem.id ? { ...item, count: item.count + 1 } : item
        ));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
    };

    return (
        <div className={styless.wrapper}>
            <form className={styless.formBtn} onSubmit={handleSubmit}>
                {
                    currentCount ? (
                        <div className={styless.countContainer}>
                            <div className={styless.countBtn}>
                                <button
                                    type="button"
                                    className={styless.countDecrease}
                                    onClick={() => decreaseItemCount()}
                                >
                                    -
                                </button>
                                <span className={styless.countBasket}>{currentCount}</span>
                                <button
                                    type="button"
                                    className={styless.countIncrease}
                                    onClick={() => increaseItemCount()}
                                >
                                    +
                                </button>
                            </div>
                            {isKhinkali && (
                                <div className={styless.minOrderText}>
                                    Минимальный заказ: {minKhinkaliCount} шт.
                                </div>
                            )}
                        </div>
                    ) : (
                        <button
                            type="button"
                            className="btn"
                            onClick={() =>
                                isTokenValid
                                    ? addToCart()
                                    : alert("Пожалуйста зарегистрируйтесь!!")
                            }
                        >
                            + В корзину
                        </button>
                    )}
            </form>

            {/* Красивый алерт */}
            {showAlert && (
                <div className={styless.alertOverlay}>
                    <div className={styless.alertBox}>
                        <div className={styless.alertContent}>
                            <span className={styless.alertIcon}>⚠️</span>
                            <p>Минимальное количество хинкали - {minKhinkaliCount} шт. Товар удален из корзины.</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default BasketButton;