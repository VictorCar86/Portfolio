import skateNextShopImg from "../assets/images/skate_next_shop.webp";
import trelloImg from "../assets/images/trello_login.webp";
import dropsImg from "../assets/images/drops_image.webp";

import type { ImageMetadata } from "astro";

export type Project = {
    title: string;
    imageSrc?: ImageMetadata;
    videoSrc?: string;
    github: string;
    page: string;
};

const projectsList: Project[] = [
    {
        title: "Skate-Next-Shop",
        imageSrc: skateNextShopImg,
        github: "https://github.com/VictorCar86/SkateNextShop",
        page: "https://skate-next-shop.vercel.app/",
    },
    {
        title: "Alifake - Mobile E-Commerce",
        videoSrc:
            "https://res.cloudinary.com/dj9wbpm5v/video/upload/v1742840242/alifake_mezwdp.webm",
        github: "https://github.com/VictorCar86/AliFake-Mobile-E-Commerce",
        page: "https://alifake.netlify.app/",
    },
    {
        title: "YardSale E-Commerce - Fullstack",
        videoSrc:
            "https://res.cloudinary.com/dj9wbpm5v/video/upload/v1742840290/yardsale_gfy7ih.webm",
        github: "https://github.com/VictorCar86/YardSale-E-Commerce",
        page: "https://yardsale-ecommerce.netlify.app/",
    },
    {
        title: "La Regina - Italian Restaurant",
        videoSrc:
            "https://res.cloudinary.com/dj9wbpm5v/video/upload/v1742840291/regina_xmrsdq.webm",
        github: "https://github.com/VictorCar86/La_Regina_italian_restaurant",
        page: "https://laregina.netlify.app/",
    },
    {
        title: "PokeAPI",
        videoSrc:
            "https://res.cloudinary.com/dj9wbpm5v/video/upload/v1742840290/pokeapi_q6ggau.webm",
        github: "https://github.com/VictorCar86/Pokemon-API",
        page: "https://victorcar86.github.io/Pokemon-API/",
    },
    {
        title: "Trello Auth - Angular",
        imageSrc: trelloImg,
        github: "https://github.com/VictorCar86/Trello-Auth-Angular",
        page: "https://trello-auth.netlify.app/",
    },
    {
        title: "Drops Manager API",
        imageSrc: dropsImg,
        github: "https://github.com/VictorCar86/Drops-Manager-API",
        page: "https://dropsmanager-1-z2490798.deta.app/docs",
    },
];

export default projectsList;
