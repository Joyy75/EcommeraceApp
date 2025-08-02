import React from "react";
import { useParams } from "react-router-dom";
import Container from "../components/Container";
import Rating from "../components/Rating";
import Breadcrumb from "../components/Breadcrumb";
import useProductStore from "../store/useProductStore";

const ProductDetail = () => {
  const { productSlug } = useParams();
  const {products} = useProductStore();
  // console.log(productId);
  const currentProduct = products.find((product) => product.slug == productSlug);
  console.log(currentProduct);
  return (
    <Container className="px-5">
      <Breadcrumb currentPageTitle="Product Details" />
      <div className="bg-white rounded-3xl shadow-inner  shadow-blue-300 p-10 mb-6 mt-5 ">
        <div className=" grid grid-cols-1 md:grid-cols-3 ">
          <div className="cols-span-1">
            <img
              src={currentProduct.image}
              className="md:w-3/4 md:h-auto h-[200px] block mb-6 md:mb-0 md:mx-auto"
              alt=""
            />
          </div>
          <div className="cols-span-1 flex flex-col gap-5 items-start">
            <h3 className="text-4xl font-bold">{currentProduct.title}</h3>
            <p className="bg-yellow-200 text-gray-700 inline-block px-5 py-1 rounded-xl shadow-lg">
              {currentProduct.category}
            </p>
            <p>{currentProduct.description}</p>
            <Rating rate={currentProduct.rating.rate} />
            <div className="flex justify-between w-full items-center">
              <p>Price :{currentProduct.price}</p>
              {/* <button className="border border-black px-4 py-1 text-sm ">
                Add Cart
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ProductDetail;
