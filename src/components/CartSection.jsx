import React from "react";
import products from "../data/Products";
import Cart from "./Cart";
import Container from "./Container";
import { Link, Links, useNavigate } from "react-router-dom";
import useCartStore from "../store/useCartStore";
import useProductStore from "../store/useProductStore";
import emptyCartImg from "../Assest/empty-cart.svg";
import toast from "react-hot-toast";
import useOrderStore from "../store/useOrderStore";

const CartSection = () => {
  const { carts, clearCart } = useCartStore();
  // const { products } = useProductStore();
  const { addOrder } = useOrderStore();

  const total = carts.reduce((pv, cv) => {
    const cost =
      cv.quantity * products.find(({ id }) => id === cv.productId).price;
    return pv + cost;
  }, 0);

  const tax = total * 0.05;
  const netTotal = total + tax;

  const handleClick = () => {
      if (carts.length === 0) {
    toast.error("Your cart is empty!");
    return;
  }
    addOrder({
      id: Date.now(), // or use a better unique ID
      date: new Date().toLocaleString(),
      status: "Processing",
      items: carts,
      netTotal,
      tax,
      total,
    });
    toast.success("Your Order Was Created!");
    clearCart();
  };

  return (
    <>
      <div className="flex flex-col bg-white gap-2  rounded-xl p-5 mb-5">
        {carts.length === 0 ? (
          <img
            className=" block mx-auto mt-10"
            src={emptyCartImg}
            alt="empty"
          />
        ) : (
          carts.map((cart) => <Cart key={cart.id} cart={cart} />)
        )}

        <div className="absolute bottom-10 left-0 w-full bg-pink-200 justify-center gap-5 flex-col items-center p-5">
          <Container className="px-5">
            <div className="border-t border-black flex justify-end gap-10 py-3">
              <div className="text-right">
                <p className="text-gray-500">Total</p>
                <p className="">{total.toFixed(2)}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-500">Tax</p>
                <p className="">{tax.toFixed(2)}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-500">Net Total</p>
                <p className="font-medium">{netTotal.toFixed(2)}</p>
              </div>
            </div>
            <div className="text-end mb-5 mt-3">
              <Link
                to="/order"
                onClick={handleClick}
                className="shadow-inner shadow-slate-400 bg-gradient-to-br from-blue-300 to-amber-100 rounded-xl px-4 py-2"
              >
                Order Now
              </Link>
            </div>
          </Container>
        </div>
      </div>
    </>
  );
};

export default CartSection;
