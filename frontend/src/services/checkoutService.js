import { getCart } from "./cartService";

export const getCheckoutData = async () => {
  return await getCart();
};