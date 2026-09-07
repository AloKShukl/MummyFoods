import biryani from "../assets/images/foods/biryani.png";
import burger from "../assets/images/foods/burger.png";
import cake from "../assets/images/foods/chocolate-lava-cake.png";
import noodles from "../assets/images/foods/hakka-noodles.png";
import pizza from "../assets/images/foods/pizza.png";
import pasta from "../assets/images/foods/white-sauce-pasta.png";

const foods = [
  {
    id: 1,
    name: "Cheese Burst Pizza",
    price: 299,
    rating: 4.8,
    offer: "25% OFF",
    image: pizza,
  },
  {
    id: 2,
    name: "Hyderabadi Chicken Biryani",
    price: 349,
    rating: 4.9,
    offer: "20% OFF",
    image: biryani,
  },
  {
    id: 3,
    name: "Double Cheese Burger",
    price: 279,
    rating: 4.8,
    offer: "15% OFF",
    image: burger,
  },
  {
    id: 4,
    name: "White Sauce Pasta",
    price: 259,
    rating: 4.7,
    offer: "10% OFF",
    image: pasta,
  },
  {
    id: 5,
    name: "Hakka Noodles",
    price: 229,
    rating: 4.7,
    offer: "18% OFF",
    image: noodles,
  },
  {
    id: 6,
    name: "Chocolate Lava Cake",
    price: 199,
    rating: 4.9,
    offer: "30% OFF",
    image: cake,
  },
];

export default foods;