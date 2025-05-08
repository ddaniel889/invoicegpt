import { useState } from "react";

import styles from "./PopUpNews.module.css";

import ImageExample from "./asset/example-image.png";
import ImageLogoExample from "./asset/example-logo.png";

import IconTimeSun from "./asset/icon-time-sun.png";
import IconTimeSunCloud from "./asset/icon-time-sun-cloud.png";
import IconTimeCloud from "./asset/icon-time-cloud.png";
import IconTimeRain from "./asset/icon-time-rain.png";

import { ReactComponent as IconArrowBold } from "./asset/icon-arrow-bold.svg";
import { ReactComponent as IconArrowDown } from "./asset/icon-arrow-down.svg";
import { ReactComponent as IconArrowUp } from "./asset/icon-arrow-up.svg";
import { ReactComponent as IconArrowGreen } from "./asset/icon-arrow-green.svg";
import { ReactComponent as IconArrowSmall } from "./asset/icon-arrow-small.svg";
import { ReactComponent as IconMagic } from "./asset/icon-magic.svg";
import { ReactComponent as IconPlus } from "./asset/icon-plus.svg";
import { ReactComponent as IconSearch } from "./asset/icon-search.svg";
import { ReactComponent as IconSettings } from "./asset/icon-settings.svg";


const PopUpNews = () => {


    const [links, setLinks] = useState([
        "Noticias destacadas",
        "Seleccionadas para ti",
        // "Noticias locales",
        // "Internacional",
        // "Tus temas",
        // "Verificación de fuentes",
    ]);


    const [news, setNews] = useState([
        {
            href: "/noticias-destacadas",
            title: "Diario de Noticias de Navarra",
            description: "Confirmada la identidad del hombre muerto en San Juan de forma violenta",
            time: "Hace 5 horas",
            image: ImageExample,
        }, {
            href: "/noticias-destacadas",
            title: "Diario de Noticias de Navarra",
            description: "Confirmada la identidad del hombre muerto en San Juan de forma violenta",
            time: "Hace 5 horas",
            image: ImageExample,
        }, {
            href: "/noticias-destacadas",
            title: "Diario de Noticias de Navarra",
            description: "Confirmada la identidad del hombre muerto en San Juan de forma violenta",
            time: "Hace 5 horas",
            image: ImageExample,
        }, {
            href: "/noticias-destacadas",
            title: "Diario de Noticias de Navarra",
            description: "Confirmada la identidad del hombre muerto en San Juan de forma violenta",
            time: "Hace 5 horas",
            image: ImageExample,
        }
    ]);


    const [weathers, setWeathers] = useState([
        {
            day: "Hoy",
            temperatureMin: "8º",
            temperatureMax: "15º",
            type: "sun",
        }, {
            day: "Hoy",
            temperatureMin: "8º",
            temperatureMax: "15º",
            type: "sun-cloud",
        }, {
            day: "Hoy",
            temperatureMin: "8º",
            temperatureMax: "15º",
            type: "cloud",
        }, {
            day: "Hoy",
            temperatureMin: "8º",
            temperatureMax: "15º",
            type: "rain",
        },

    ]);


    const [spots, setSpots] = useState([
        {
            type: "spot",
            name: "Spotify",
            price: "60,80",
            variation: "-0,10%",
        }, {
            type: "spot",
            name: "Google",
            price: "100,20",
            variation: "+0,20%",
        }, {
            type: "spot",
            name: "Apple",
            price: "10,45",
            variation: "+10,15%",
        }, {
            type: "spot",
            name: "Microsoft",
            price: "40,45",
            variation: "-5,10%",
        }
    ])

    return (

        <div className={styles.popUpNewsContainer}>
            <div className={styles.popUpNewsContainerHeader}>
                <div className={styles.popUpNewsContainerHeaderInfo}>
                    <b>
                        Tu resumen
                    </b>
                    <span>
                        martes, 6 de mayo
                    </span>
                </div>
                <div className={styles.popUpNewsContainerHeaderWeather}>
                    <button>
                        <IconArrowSmall />
                    </button>
                    <div className={styles.popUpNewsContainerHeaderWeatherToday}>
                        <span>
                            Barcelona
                        </span>
                        <b>
                            12ºC
                        </b>
                        <span>
                            El tiempo de Google
                        </span>
                    </div>
                    <div className={styles.popUpNewsContainerHeaderWeatherDays}>
                        {weathers.map((item, index) => (
                            <div
                                key={index}
                                className={styles.popUpNewsContainerHeaderWeatherDaysItem}
                            >
                                <span>
                                    {item.day}
                                </span>
                                {item.type === "sun" ? (
                                    <img src={IconTimeSun} alt="IconTimeSun" />
                                ) : item.type === "sun-cloud" ? (
                                    <img src={IconTimeSunCloud} alt="IconTimeSunCloud" />
                                ) : item.type === "cloud" ? (
                                    <img src={IconTimeCloud} alt="IconTimeCloud" />
                                ) : item.type === "rain" ? (
                                    <img src={IconTimeRain} alt="IconTimeRain" />
                                ) : null}
                                <div className={styles.popUpNewsContainerHeaderWeatherDaysItemTemperature}>
                                    <span className={styles.popUpNewsContainerHeaderWeatherDaysItemTemperatureMin}>
                                        {item.temperatureMin}
                                    </span>
                                    <span>
                                        {item.temperatureMax}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className={styles.popUpNewsContainerActionsContainer}>
                <div className={styles.popUpNewsContainerActions}>

                    <button className={styles.popUpNewsContainerActionsButton}>
                        Cobertura completa
                        <IconMagic />
                    </button>
                    <div className={styles.popUpNewsContainerActionsButtons}>
                        <button>
                            <IconPlus />
                        </button>
                        <button>
                            <IconSearch />
                        </button>
                    </div>
                </div>
                <div className={styles.popUpNewsContainerList}>

                    <div className={styles.popUpNewsContainerListSpot}>
                        {spots.map((item, index) => (
                            <div
                                key={index}
                                className={styles.popUpNewsContainerListSpotItem}
                            >
                                <div className={styles.popUpNewsContainerListSpotItemLeft}>
                                    <b>
                                        {item.type === "spot" ? "SPOT" : "SPOT"}
                                    </b>
                                    <span>
                                        {item.name}
                                    </span>
                                </div>
                                <div className={styles.popUpNewsContainerListSpotItemRight}>
                                    <b>
                                        {item.price}
                                    </b>
                                    <div className={styles.down}>
                                        {item.variation}
                                        {item.variation.includes("-") ? (
                                            <IconArrowDown />
                                        ) : item.variation.includes("+") ? (
                                            <IconArrowUp />
                                        ) : null}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button>
                        <IconArrowBold />
                    </button>
                </div>
                <div className={styles.popUpNewsContainerActionsLinks}>
                    {links.map((item, index) => (
                        <div
                            key={index}
                            className={styles.popUpNewsContainerActionsLinksItem}
                        >
                            <span>
                                {item}
                            </span>
                            <IconArrowGreen />
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.popUpNewsContainerItems}>
                {news.map((item, index) => (
                    <div
                        key={index}
                        className={styles.popUpNewsContainerItem}
                    >
                        <div className={styles.content}>
                            <div className={styles.header}>
                                <img src={ImageLogoExample} alt="example" />
                                <b>
                                    {item.title || "Diario de Noticias de Navarra"}
                                </b>
                            </div>
                            <p>
                                {item.description || "Confirmada la identidad del hombre muerto en San Juan de forma violenta"}
                            </p>
                            <span>
                                {item.time || "Hace 5 horas"}
                            </span>
                        </div>
                        <div className={styles.image}>
                            <img src={item.image} alt="example" />
                            <div>
                                <IconMagic />
                            </div>
                        </div>
                    </div>
                ))}

                {false && (
                    <div className={styles.popUpNewsContainerNone}>
                        <b>
                            lorem ipsum
                        </b>
                        <p>
                            lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};


export default PopUpNews;