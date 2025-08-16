import React from "react";
import { useParams } from "react-router";
import { fetchSingleProductQuerry } from "../../hook/ProductHooks";

const ProductDetail = () => {
  
  const { id } = useParams();
  

 let { data: product, isLoading, error } = fetchSingleProductQuerry(id);
 console.log(isLoading);
 
 
  
  if (!isLoading) return (
    <div className='max-w-6xl mx-auto p-6'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-10 bg-white shadow-lg p-6 rounded-xl'>
        {/* Product Image */}
        <div className='flex justify-center items-center'>
          <img
            src={product.image}
            alt={product.title}
            className='rounded-lg shadow-md w-full h-auto max-h-[400px] object-contain'
          />
        </div>

        {/* Product Info */}
        <div className='flex flex-col justify-between'>
          <div>
            <h1 className='text-3xl font-bold text-gray-800'>
              {product.title}
            </h1>
            <p className='text-gray-600 mt-3'>{product.description}</p>
          </div>

          <div className='mt-6'>
            <span className='text-2xl font-bold text-blue-600'>
              ${product.price}
            </span>
          </div>

          {/* Buttons */}
          <div className='mt-6 flex gap-4'>
            <button className='px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow transition'>
              Add to Cart
            </button>
            <button className='px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg shadow transition'>
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
  else return <h1>Loading...</h1>;
};

export default ProductDetail;
