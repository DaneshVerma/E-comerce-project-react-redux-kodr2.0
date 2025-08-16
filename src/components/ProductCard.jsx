import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { addToCart } from "../features/CartReducer";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  function handleAddToCart() {
    console.log(product);

    dispatch(addToCart(product));
  }
  return (
    <div
      onClick={() => navigate(`product/${product.id}`)}
      className='bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition duration-300'
    >
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.title}
        className='h-48 w-full object-contain'
      />

      {/* Product Info */}
      <div className='p-4'>
        <h3 className='text-lg font-semibold text-gray-800 truncate'>
          {product.title}
        </h3>
        <p className='text-gray-600 text-sm mt-1 line-clamp-2'>
          {product.description}
        </p>

        <div className='flex items-center justify-between mt-4'>
          <span className='text-xl font-bold text-blue-600'>
            ${product.price}
          </span>
          <button
            onClick={() => {
              handleAddToCart();
            }}
            className='px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition'
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
