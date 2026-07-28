import espresso from "../assets/images/espresso.webp";
import americano from "../assets/images/americano.webp";
import latte from "../assets/images/latte.webp";
import cappuccino from "../assets/images/cappuccino.webp";
import flatWhite from "../assets/images/flat-white.webp";
import mocha from "../assets/images/mocha.webp";
import coldBrew from "../assets/images/cold-brew.webp";
import caramelLatte from "../assets/images/caramel-latte.webp";

const menu = [
  {
    id: 1,
    title: "Espresso",
    description: "Yoğun aromalı klasik İtalyan kahvesi.",
    price: 95,
    image: espresso,
  },
  {
    id: 2,
    title: "Americano",
    description: "Espresso ve sıcak su ile hazırlanan hafif içim.",
    price: 110,
    image: americano,
  },
  {
    id: 3,
    title: "Latte",
    description: "Kadifemsi süt köpüğü ile yumuşak lezzet.",
    price: 145,
    image: latte,
  },
  {
    id: 4,
    title: "Cappuccino",
    description: "Dengeli espresso, süt ve köpük uyumu.",
    price: 150,
    image: cappuccino,
  },
  {
    id: 5,
    title: "Flat White",
    description: "Çift shot espresso ve ince süt dokusu.",
    price: 155,
    image: flatWhite,
  },
  {
    id: 6,
    title: "Mocha",
    description: "Kahve ve çikolatanın mükemmel birleşimi.",
    price: 165,
    image: mocha,
  },
  {
    id: 7,
    title: "Cold Brew",
    description: "Uzun süre demlenmiş ferahlatıcı kahve.",
    price: 160,
    image: coldBrew,
  },
  {
    id: 8,
    title: "Caramel Latte",
    description: "Karamel aromalı yumuşak latte.",
    price: 170,
    image: caramelLatte,
  },
];

export default menu;