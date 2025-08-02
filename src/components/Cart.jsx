import React from "react";
import useProductStore from "../store/useProductStore";
import useCartStore from "../store/useCartStore";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

const Cart = ({ cart: { id, productId, quantity } }) => {
  const { products } = useProductStore();
  const { increaseQuantity, decreaseQuantity, removeCart } = useCartStore();

  const product = products.find((el) => el.id === productId);
  const cost = product.price * quantity;

  const handleIncreaseQuantity = () => {
    increaseQuantity(id);
  };
  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      decreaseQuantity(id);
    } else {
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      }).then((result) => {
        if (result.isConfirmed) {
          removeCart(id);
          toast.success("Item successfully removed")
        }
      });
    }
  };
  return (
    <div className="border-b-2 p-3 grid grid-cols-6">
      <div className="col-span-1">
        <img src={product.image} className="h-16" alt="" />
      </div>
      <div className="col-span-3">
        <p className="mb-2 text-gray-500">{product.title}</p>
        <p className="text-blue-600 font-semibold">Price:({product.price})</p>
      </div>
      <div className="col-span-1">
        <p className="mb-2 text-center ">Quantity</p>
        <div className="flex gap-3">
          <button
            onClick={handleDecreaseQuantity}
            className="bg-blue-300 text-black px-2 py-0.5  rounded-lg"
          >
            -
          </button>
          {quantity}
          <button
            onClick={handleIncreaseQuantity}
            className="bg-pink-300 text-black px-2 py-0.5 rounded-lg"
          >
            +
          </button>
        </div>
      </div>
      <div className="col-span-1">
        <p className="text-end">Total</p>
        <p className="text-end text-xl mt-3">{cost.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default Cart;
