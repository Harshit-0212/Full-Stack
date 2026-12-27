import { useEffect, useState } from "react";
import api from "../config/AxiosConfig";
import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";
import { TfiFaceSad } from "react-icons/tfi";

const Products = () => {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/products");
      const storedProducts = JSON.parse(
        localStorage.getItem("addedProducts") || "[]"
      );

      const validAddedProducts = storedProducts.filter(
        (product) => Number(product.id) > 20
      );

      localStorage.setItem(
        "addedProducts",
        JSON.stringify(validAddedProducts)
      );

      const apiIds = new Set(res.data.map((product) => String(product.id)));
      const uniqueAddedProducts = validAddedProducts.filter(
        (product) => !apiIds.has(String(product.id))
      );

      setProducts([...res.data, ...uniqueAddedProducts]);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      {loading ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="text-6xl">
            <AiOutlineLoading className="animate-spin text-green-500" />
          </div>
        </div>
      ) : error ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <VscErrorCompact className=" text-red-500 text-6xl" />
            {error}
          </div>
        </div>
      ) : products.length > 0 ? (
        <div className="min-h-[90vh] bg-gray-100 px-12 py-10">
          <div className="mx-auto max-w-7xl">
            <h1 className="mb-6 text-3xl font-bold">Products</h1>

            <div className="grid grid-cols-3 gap-5">
              {products.map((item) => (
                <div key={item.id} className=" bg-white p-4 shadow">
                  <div className="mb-4 flex h-48 items-center justify-center bg-gray-50 p-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <p className="mb-1 text-sm text-gray-500">{item.category}</p>
                  <h2
                    className="mb-2 font-semibold"
                    title={item.title}
                  >
                    {item.title.length > 50
                      ? `${item.title.slice(0, 50)}...`
                      : item.title}
                  </h2>
                  <p className="text-lg font-bold">${item.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex h-[70vh] w-full flex-col items-center justify-center gap-3 text-[#60675e]">
          <div className="flex flex-col gap-4 items-center justify-center">
            <TfiFaceSad className="text-5xl text-[#8a9584]" />
            <p className="text-lg font-medium">No products found</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Products;
