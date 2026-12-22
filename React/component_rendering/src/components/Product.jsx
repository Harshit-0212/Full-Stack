import React from "react";

export const Product = (props) => {
  function AddtoCart() {
    props.selectProduct(props.pdtName);
  }
  return (
    <>
      <div className="border rounded m-3 p-5 w-lg">
        <div>
          <img
            src="data:image/jpeg;base64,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"
            alt=""
            className="h-60 w-100%"
          />
        </div>
        <div className="text-sm font-medium">action</div>
        <div className="text-lg font-bold text-red-400">{props.pdtName}</div>
        <div className="flex justify-items-start gap-1 ">
          <div className="text-md font-bold text-black">$12</div>
          <div className="text-md font-medium text-gray-500">$10</div>
          <div className="text-md text-green-500 font-bold">72% off</div>
        </div>

        <div className="flex justify-around">
          <div className="text-md text-pink-500">Only few left</div>
          <button
            className="border px-5 py-3 bg-blue-400 hover:bg-blue-700 text-white rounded"
            onClick={AddtoCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </>
  );
};

export default Product;
