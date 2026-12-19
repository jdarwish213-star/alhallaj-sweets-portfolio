import sweet1 from "../assets/images/sweet1.png";
import sweet2 from "../assets/images/sweet2.png";
import sweet3 from "../assets/images/sweet3.png";
import sweet4 from "../assets/images/sweet4.png";
import Eclair1 from "../assets/images/sweet4-1.png";
import Eclair2 from "../assets/images/sweet4-2.png";
import Eclair3 from "../assets/images/sweet4-3.png";
import Eclair4 from "../assets/images/sweet4-4.png";
import Cake1 from "../assets/images/sweet3-1.png";
import Cake2 from "../assets/images/sweet3-2.png";
import Cake3 from "../assets/images/sweet3-3.png";
import Cake4 from "../assets/images/sweet3-4.png";
import baklava4 from "../assets/images/sweet2-4.png";
import baklava1 from "../assets/images/sweet2-1.png";
import baklava2 from "../assets/images/sweet2-2.png";
import baklava3 from "../assets/images/sweet2-3.png";
import Donat1 from "../assets/images/sweet1-1.png";
import Donat2 from "../assets/images/sweet1-2.png";
import Donat3 from "../assets/images/sweet1-3.png";
import Donat4 from "../assets/images/sweet1-4.png";

export const DEFAULT_PRICE = "$1.50";

export const groups = [
  {
    id: "donuts",
    name: "Donuts",
    image: sweet2,
    scale: 1,
    featuredTitle: "Chocolate Donut",
    featuredDesc: "Box of 12",
    featuredPrice: "$2.00",
    products: [
      { name: "Strawberry Donut", desc: "Box of 6", price: "$1.00", image: Donat1 },
      { name: "Milk Donut", desc: "Box of 6", price: "$1.50", image: Donat2 },
      { name: "Pistachio Donut", desc: "Box of 6", price: "$1.50", image: Donat3 },
      { name: "Caramel Donut", desc: "Box of 6", price: "$2.00", image: Donat4 },
    ],
    tag: "Soft & Sugary",
    blurb: "Golden, fluffy and freshly glazed.",
  },
  {
    id: "baklava",
    name: "Baklava",
    image: sweet1,
    scale: 1,
    featuredTitle: "Square Pistachio Baklava",
    featuredDesc: "1.5kg Mix",
    featuredPrice: "$2.00",
    products: [
      { name: "Assorted Baklava", desc: "500g", price: "$1.50", image: baklava1 },
      { name: "Pistachio Rolls", desc: "1kg", price: "$1.50", image: baklava2 },
      { name: "Pistachio Burma", desc: "1kg", price: "$2.00", image: baklava3 },
      { name: "Muska Baklava", desc: "1kg", price: "$2.00", image: baklava4 },
    ],
    tag: "Oriental Classics",
    blurb: "Crisp layers with pure syrup & nuts.",
  },
  {
    id: "eclair",
    name: "Eclair",
    image: sweet4,
    scale: 1.7,
    lift: 70,
    featuredTitle: "Luxury Eclair",
    featuredDesc: "10 pieces",
    featuredPrice: "$2.00",
    products: [
      { name: " Milk Eclair", desc: "5 pieces", price: "$1.00", image: Eclair1 },
      { name: "Strawberry Eclair", desc: "5 pieces", price: "$1.50", image: Eclair2 },
      { name: "Pistachio Eclair", desc: "5 pieces", price: "$2.00", image: Eclair3 },
      { name: "Chocolate Eclair", desc: "5 pieces", price: "$1.50", image: Eclair4 },
    ],
    tag: "Cream Delights",
    blurb: "Silky cream in a delicate shell.",
  },
  {
    id: "gateau",
    name: "Gateau",
    image: sweet3,
    scale: 1,
    featuredTitle: "Signature Gateau",
    featuredDesc: "Serves 12",
    featuredPrice: "$2.00",
    products: [
      { name: "Milk Cake", desc: "Size 24", price: "$1.50", image: Cake1 },
      { name: "Strawberry Cake", desc: "Size 24", price: "$2.00", image: Cake2 },
      { name: "Pistachio Cake", desc: "Size 20", price: "$2.00", image: Cake3 },
      { name: "Chocolate Cake", desc: "Serves 8", price: "$1.50", image: Cake4 },
    ],
    tag: "Celebration Cakes",
    blurb: "Made to be the centerpiece of every table.",
  },
];