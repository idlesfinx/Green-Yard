import snake from "@/assets/snake.webp";
import pothos from "@/assets/pothos.webp";
import areca from "@/assets/areca.webp";
import calathea from "@/assets/calathea.webp";
import spider from "@/assets/spider.webp";
import zz from "@/assets/zz.webp";
import bougainvillea from "@/assets/bougainvillea.webp";
import hibiscus from "@/assets/hibiscus.webp";
import croton from "@/assets/croton.webp";
import bamboo from "@/assets/bamboo.webp";
import jasmine from "@/assets/jasmine.webp";
import fern from "@/assets/fern.webp";
const img = { snake, pothos, areca, calathea, spider, zz, bougainvillea, hibiscus, croton, bamboo, jasmine, fern };

// Swap WHATSAPP_NUMBER for the real hotline (country code, digits only).
export const WHATSAPP_NUMBER = "94710850662";
export const waLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type Plant = {
  id: string;
  name: string;
  type: "Indoor" | "Outdoor";
  tip: string;
  price: number;
  easy: boolean;
  petSafe: boolean;
  image: string;
};

export const PLANTS: Plant[] = [
  { id: "snake", image: img.snake, name: "Snake Plant", type: "Indoor", tip: "Happy in low light, water every 2–3 weeks", price: 1800, easy: true, petSafe: false },
  { id: "pothos", image: img.pothos, name: "Golden Pothos", type: "Indoor", tip: "Likes bright indirect light", price: 1200, easy: true, petSafe: false },
  { id: "areca", image: img.areca, name: "Areca Palm", type: "Indoor", tip: "Great for bright living rooms", price: 3500, easy: false, petSafe: true },
  { id: "calathea", image: img.calathea, name: "Calathea", type: "Indoor", tip: "Keep soil lightly moist, no harsh sun", price: 2400, easy: false, petSafe: true },
  { id: "spider", image: img.spider, name: "Spider Plant", type: "Indoor", tip: "Easy grower, loves hanging pots", price: 950, easy: true, petSafe: true },
  { id: "zz", image: img.zz, name: "ZZ Plant", type: "Indoor", tip: "Perfect for busy people and offices", price: 2200, easy: true, petSafe: false },
  { id: "bougainvillea", image: img.bougainvillea, name: "Bougainvillea", type: "Outdoor", tip: "Great for sunny yards and walls", price: 1500, easy: true, petSafe: true },
  { id: "hibiscus", image: img.hibiscus, name: "Hibiscus", type: "Outdoor", tip: "Needs full sun and regular water", price: 1300, easy: false, petSafe: true },
  { id: "croton", image: img.croton, name: "Croton", type: "Outdoor", tip: "Bright colours for sunny balconies", price: 1100, easy: true, petSafe: false },
  { id: "bamboo", image: img.bamboo, name: "Lucky Bamboo Palm", type: "Outdoor", tip: "Makes a lovely green screen", price: 2800, easy: true, petSafe: true },
  { id: "jasmine", image: img.jasmine, name: "Jasmine", type: "Outdoor", tip: "Sweet smell, likes morning sun", price: 1400, easy: false, petSafe: true },
  { id: "fern", image: img.fern, name: "Boston Fern", type: "Outdoor", tip: "Best in shady, humid corners", price: 1600, easy: false, petSafe: true },
];

export const TOWNS = ["Dehiwala","Mount Lavinia","Moratuwa","Ratmalana","Nugegoda","Maharagama","Colombo 03","Colombo 05","Colombo 07","Battaramulla","Kotte","Piliyandala"];

export const rs = (n: number) => `Rs. ${n.toLocaleString("en-LK")}`;
