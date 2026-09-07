import { createContext, useContext, useEffect, useState } from "react";
import { getCart } from "../services/cartService";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cartCount, setCartCount] = useState(0);

  const loadCart = async () => {

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        setCartCount(0);
        return;
      }

      const cart = await getCart();

      const totalItems = cart.items.reduce(
        (sum, item) => sum + item.quantity,
        0
      );

      setCartCount(totalItems);

    } catch (error) {

      console.error("Cart Error:", error);

      setCartCount(0);

    }

  };

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <CartContext.Provider
  value={{
    cartCount,
    setCartCount,
    loadCart,
  }}
>
      {children}
    </CartContext.Provider>
  );

};

export const useCart = () => useContext(CartContext);