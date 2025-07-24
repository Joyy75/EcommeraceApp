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
      className="p-5 border border-black flex flex-col items-start gap-5"
    >
      <img src={image} className=" h-40 line-clamp-2 " alt="" />
      <p className="font-bold">{title}</p>
      <Rating rate={rate} />
      <div className="flex justify-between items-end w-full ">
        <p>{price}</p>
        {carts.find((cart) => cart.productId === id) ? (
          <button onClick={handleAddedBtn} className="text-sm border border-black bg-black text-white px-4 py-1">
            Added
          </button>
        ) : (
          <button onClick={handleAddCartBtn} className="border border-black px-4 py-1 text-sm ">
            Add Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
