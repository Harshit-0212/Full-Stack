import { useEffect, useState } from "react";
import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";
import { Link, useParams } from "react-router-dom";
import api from "../config/AxiosConfig";

const Productdetails = () => {
  const { id } = useParams();
  const [result, setResult] = useState({ id: null, product: null, error: null });

  useEffect(() => {
    let isCurrentRequest = true;

    const fetchProductDetails = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        if (isCurrentRequest) {
          setResult({ id, product: response.data, error: null });
        }
      } catch (requestError) {
        if (isCurrentRequest) {
          setResult({
            id,
            product: null,
            error:
              requestError.response?.data?.message ||
              requestError.message ||
              "Unable to load this product.",
          });
        }
      }
    };

    fetchProductDetails();
    return () => {
      isCurrentRequest = false;
    };
  }, [id]);

  const isLoading = result.id !== id;

  if (isLoading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center gap-3 text-gray-600">
        <AiOutlineLoading className="animate-spin text-3xl text-green-600" />
        <span>Loading product...</span>
      </main>
    );
  }

  if (result.error) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <VscErrorCompact className="text-5xl text-red-500" />
        <p role="alert" className="text-gray-700">{result.error}</p>
        <Link to="/products" className="font-semibold text-green-700 hover:underline">
          Back to products
        </Link>
      </main>
    );
  }

  const product = result.product;

  if (!product) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-gray-700">Product not found.</p>
        <Link to="/products" className="font-semibold text-green-700 hover:underline">
          Back to products
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-gray-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link to="/products" className="mb-6 inline-flex font-medium text-green-700 hover:underline">
          &larr; Back to products
        </Link>

        <article className="grid gap-8 rounded-lg border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-2 md:gap-10 md:p-8">
          <div className="flex min-h-72 items-center justify-center bg-white p-4 sm:min-h-96">
            <img
              src={product.image}
              alt={product.title || "Product image"}
              className="max-h-[28rem] w-full object-contain"
            />
          </div>

          <div className="flex flex-col">
            <p className="mb-2 text-sm font-semibold uppercase text-green-700">
              {product.category}
            </p>
            <h1 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
              {product.title}
            </h1>
            <p className="mt-4 text-2xl font-bold text-gray-900">
              ₹{Number(product.price).toFixed(2)}
            </p>

            {product.rating && (
              <p className="mt-3 text-sm text-gray-700">
                <span className="font-semibold text-amber-600">
                  {product.rating.rate} / 5 stars
                </span>
                {product.rating.count != null && (
                  <span className="ml-2">({product.rating.count} ratings)</span>
                )}
              </p>
            )}

            <section className="mt-8 border-t border-gray-200 pt-5">
              <h2 className="text-lg font-semibold text-gray-900">Description</h2>
              <p className="mt-2 whitespace-pre-line leading-7 text-gray-700">
                {product.description || "No description available."}
              </p>
            </section>

            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-t border-gray-200 pt-5 text-sm">
              <dt className="font-semibold text-gray-600">Product ID</dt>
              <dd className="text-gray-800">{product.id}</dd>
              <dt className="font-semibold text-gray-600">Category</dt>
              <dd className="capitalize text-gray-800">{product.category}</dd>
            </dl>
          </div>
        </article>
      </div>
    </main>
  );
};

export default Productdetails;
