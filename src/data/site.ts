import type { ImageMetadata } from "astro";

import pinkTulips from "../assets/images/featured/pink-tulips.webp";
import springBouquet from "../assets/images/featured/spring-bouquet.webp";
import yellowTulips from "../assets/images/featured/yellow-tulips.webp";
import delivery from "../assets/images/perks/delivery.webp";
import freshFlowers from "../assets/images/perks/fresh-flowers.webp";
import support from "../assets/images/perks/support.webp";
import pinkRoses from "../assets/images/instagram/pink-roses.webp";
import cosmosBouquet from "../assets/images/instagram/cosmos-bouquet.webp";
import teacupBouquet from "../assets/images/instagram/teacup-bouquet.webp";
import redRoses from "../assets/images/instagram/red-roses.webp";

export const site = {
  name: "FlowerShop",
  title: "FlowerShop — Fresh flowers delivered the same day",
  description:
    "FlowerShop brings hand-picked, locally grown flowers to your door. Browse featured bouquets, grab today's hot deal and get a $30 coupon on your first order.",
  email: "hello@flowershop.example",
  since: 2020,
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Featured", href: "#featured" },
  { label: "Deals", href: "#deals" },
  { label: "Instagram", href: "#instagram" },
  { label: "Contact", href: "#newsletter" },
] as const;

export interface Flower {
  name: string;
  price: string;
  image: ImageMetadata;
  /** Tailwind background class for the arch card. */
  tone: string;
}

export const featuredFlowers: Flower[] = [
  {
    name: "Pink Tulip Bunch",
    price: "$24.00",
    image: pinkTulips,
    tone: "bg-orchid",
  },
  {
    name: "Spring Bouquet",
    price: "$39.00",
    image: springBouquet,
    tone: "bg-mint",
  },
  {
    name: "Yellow Tulips",
    price: "$22.00",
    image: yellowTulips,
    tone: "bg-sage",
  },
];

export const perks = [
  { title: "Same Day Delivery. Click & Collect.", icon: delivery },
  { title: "Fresh Flowers. Local Growers.", icon: freshFlowers },
  { title: "24/7 Free Support.", icon: support },
];

export const instagramPosts = [
  { alt: "Pink garden roses arranged on a white table", image: pinkRoses },
  { alt: "Illustrated bouquet of pink and white cosmos", image: cosmosBouquet },
  { alt: "Spring flowers arranged in a white teacup", image: teacupBouquet },
  { alt: "Two long-stemmed red roses", image: redRoses },
];

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/", icon: "facebook" },
  { label: "Pinterest", href: "https://www.pinterest.com/", icon: "pinterest" },
] as const;
