import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaTrash } from "react-icons/fa";
import { getCart, addToCartApi } from "../../services/cartService";

const BASE_URL = "http://localhost/glamride/";

export default function Cart() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const rawCid = localStorage.getItem("cid");
  const cid =
    rawCid && rawCid !== "undefined" && rawCid !== "null" ? rawCid : "";

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const res = await getCart(user.id);

      if (res.success) {
        console.log("Cart load incoming cid:", cid);
        console.log("Cart load localStorage.cid:", localStorage.getItem("cid"));

        // Normalize data
        const newCart = res.cart_items.map((item) => ({
          id: item.product_id,
          product_id: item.product_id,

          title: item.product_name,
          product_name: item.product_name,

          price: Number(item.product_price),
          product_price: Number(item.product_price),

          qty: Number(item.quantity),
          quantity: Number(item.quantity),

          img: item.product_image,
          product_image: item.product_image,

          subtotal: Number(item.subtotal || 0),

          // Preserve the original main category id from localStorage.
          cid: cid,
          sid: item.sid || "",
        }));

        setCart(newCart);
        setTotal(Number(res.grand_total));

        // Checkout / Payment / Booking ke liye
        localStorage.setItem("cart", JSON.stringify(newCart));
        localStorage.setItem("cartTotal", res.grand_total);
        console.log("Cart outgoing cid:", cid);
      } else {
        setCart([]);
        setTotal(0);

        localStorage.removeItem("cart");
        localStorage.removeItem("cartTotal");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const updateQty = async (item, type) => {
    let qty = item.quantity;

    qty = type === "plus" ? qty + 1 : qty - 1;

    if (qty < 0) qty = 0;

    await addToCartApi({
      user_id: user.id,
      product_id: item.product_id,
      product_name: item.product_name,
      product_price: item.product_price,
      product_image: item.product_image,
      quantity: 0,
    });

    await loadCart();
  };

  const removeItem = async (item) => {
    await addToCartApi({
      user_id: user.id,
      product_id: item.product_id,
      product_name: item.product_name,
      product_price: item.product_price,
      product_image: item.product_image,
      quantity: 0,
    });

    loadCart();
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-36">
      <div className="bg-white p-4 shadow flex items-center gap-4">
        <button onClick={() => navigate(-1)}>
          <FaArrowLeft />
        </button>

        <h2 className="font-bold text-xl">My Cart</h2>
      </div>

      {cart.length === 0 ? (
        <div className="text-center mt-20">Cart Empty</div>
      ) : (
        <>
          <div className="p-4 space-y-4">
            {cart.map((item) => (
              <div
                key={item.product_id}
                className="bg-white rounded-xl shadow p-3 flex gap-4"
              >
                <img
                  src={BASE_URL + item.product_image}
                  className="w-28 h-28 rounded-xl object-cover"
                />

                <div className="flex-1">
                  <h3 className="font-bold">{item.product_name}</h3>

                  <p className="text-pink-600 text-xl font-bold mt-2">
                    ₹{item.product_price}
                  </p>

                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() => updateQty(item, "minus")}
                      className="w-8 h-8 rounded bg-gray-200"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQty(item, "plus")}
                      className="w-8 h-8 rounded bg-pink-600 text-white"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeItem(item)}
                  className="text-red-500"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          <div className="fixed bottom-0 left-0 right-0 bg-white p-4 shadow-lg">
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>

              <span>₹{total}</span>
            </div>

            <button
              onClick={() => {
                console.log("Cart proceed outgoing cid:", cid);
                console.log(
                  "Cart proceed localStorage.cid:",
                  localStorage.getItem("cid"),
                );
                navigate("/address");
              }}
              className="w-full mt-4 bg-pink-600 text-white py-3 rounded-xl"
            >
              Proceed To Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
