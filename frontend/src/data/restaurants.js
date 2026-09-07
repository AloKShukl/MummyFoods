import biryani from "../assets/images/biryani.jpg";
import burger from "../assets/images/burger.jpg";
import pizza from "../assets/images/pizza.jpg";

const restaurants = [
  {
    id: 1,
    name: "Royal Biryani",
    category: "Biryani • Mughlai",
    rating: "4.8",
    time: "25 mins",
    distance: "1.2 km",
    price: "₹250 for two",
    discount: "🔥 50% OFF",
    status: "🟢 Open",
    delivery: "Free Delivery",
    bestseller: true,
    image: biryani,
  },

  {
    id: 2,
    name: "Pizza Hub",
    category: "Pizza • Italian",
    rating: "4.7",
    time: "18 mins",
    distance: "1.2 km",
    price: "₹350 for two",
    discount: "🔥 50% OFF",
    status: "🟢 Open",
    delivery: "Free Delivery",
    bestseller: true,
    image: pizza,
  },

  {
    id: 3,
    name: "Burger Point",
    category: "Fast Food",
    rating: "4.5",
    time: "20 mins",
    distance: "1.2 km",
    price: "₹180 for two",
    discount: "🔥 50% OFF",
    status: "🟢 Open",
    delivery: "Free Delivery",
    bestseller: false,
    image: burger,
  },
];

export default restaurants;