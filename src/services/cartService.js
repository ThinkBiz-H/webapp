import api from "../api/api";

// Get Cart
export const getCart = async (userId) => {
  const { data } = await api.get(`pcapi/get_cart.php?user_id=${userId}`);
  return data;
};

// Add / Update / Remove Cart
export const addToCartApi = async (payload) => {
  const formData = new FormData();

  formData.append("user_id", payload.user_id);
  formData.append("product_id", payload.product_id);
  formData.append("product_name", payload.product_name);
  formData.append("product_price", payload.product_price);
  formData.append("product_image", payload.product_image);
  formData.append("quantity", payload.quantity);

  const { data } = await api.post("pcapi/add_to_cart.php", formData);

  return data;
};
