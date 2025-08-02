import React from "react";
import Rating from "./Rating";

import { Link, useNavigate } from "react-router-dom";
import useCartStore from "../store/useCartStore";
import toast from "react-hot-toast";

const ProductCard = ({
  product: {
    id,
    slug,
    title,
    price,
    image,
    rating: { rate },
  },
}) => {
  const { carts, addCart } = useCartStore();

  const navigate = useNavigate();
  const handleAddedBtn = (event) => {
    event.stopPropagation();
    toast.error("Item is already added in my Cart");
  }

  const handleAddCartBtn = (event) => {
    event.stopPropagation();
    const newCart = {
      id: Date.now(),
      productId: id,
      quantity: 1,
    };
    addCart(newCart);
  }
  const handleOpenDetail = () => {
    navigate(`/product-detail/${slug}`)
  };
  return (
    <div
      onClick={handleOpenDetail}
      className="p-5 bg-white rounded-xl shadow-2xl hover:scale-90 transition-all hover:shadow-lg cursor-pointer flex flex-col items-start gap-5"
    >
      <img src={image} className=" h-40 line-clamp-3 " alt="" />
      <p className="font-bold">{title}</p>
      <Rating rate={rate} />
      <div className="flex justify-between items-end w-full ">
        <p className="text-base">{price} $</p>
        {carts.find((cart) => cart.productId === id) ? (
          <button
            onClick={handleAddedBtn}
            className="text-sm border shadow-lg bg-gradient-to-br from-blue-300 to-amber-100 text-black rounded-xl px-4 py-1"
          >
            Added
          </button>
        ) : (
          <button
            onClick={handleAddCartBtn}
            className=" shadow-lg bg-yellow-100  text-black rounded-xl px-4 py-1 text-sm "
          >
            Add Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
