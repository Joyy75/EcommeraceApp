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
      <div className="flex flex-col gap-5 h-full">
        {carts.length === 0 ? (
          <img
            className=" block mx-auto mt-10"
            src={emptyCartImg}
            alt="empty"
          />
        ) : (
          carts.map((cart) => <Cart key={cart.id} cart={cart} />)
        )}

        <div className="absolute bottom-10 left-0 w-full bg-white ">
          <Container className="px-5">
            <div className="border-t border-black flex justify-end gap-10 py-3">
              <div className="text-right">
                <p className="text-gray-500">Total</p>
                <p className="font-bold">{total.toFixed(2)}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-500">Tax</p>
                <p className="font-bold">{tax.toFixed(2)}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-500">Net Total</p>
                <p className="font-bold">{netTotal.toFixed(2)}</p>
              </div>
            </div>
            <div className="text-end mb-5 mt-3">
              <Link
                to="/order"
                onClick={handleClick}
                className="border border-black px-4 py-2"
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
