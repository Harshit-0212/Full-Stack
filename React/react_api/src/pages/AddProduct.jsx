import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../config/AxiosConfig";

const initialProduct = {
  id: "",
  title: "",
  price: "",
  description: "",
  category: "",
  image: "",
};

const AddProduct = () => {
  const [product, setProduct] = useState(initialProduct);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setProduct((previous) => ({ ...previous, [name]: value }));

    if (name === "id" && message) {
      setMessage("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const productId = Number(product.id);

    if (!Number.isInteger(productId) || productId <= 20) {
      setMessage("the id must be greater than 20");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await api.post("/products", {
        ...product,
        id: Number(product.id),
        price: Number(product.price),
      });

      const addedProduct = {
        ...product,
        id: product.id ? Number(product.id) : response.data?.id || `local-${Date.now()}`,
        price: Number(product.price),
      };

      const savedProducts = JSON.parse(
        localStorage.getItem("addedProducts") || "[]"
      );
      localStorage.setItem(
        "addedProducts",
        JSON.stringify([addedProduct, ...savedProducts])
      );

      setProduct(initialProduct);
      setMessage("Product added successfully.");
      navigate("/products");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to add the product. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[90vh] bg-gray-100 px-4 py-10">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto w-full max-w-xl rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
      >
        <h1 className="mb-6 text-2xl font-bold text-gray-800">Add Product</h1>

        <div className="grid gap-4">
          <label className="grid gap-1 text-sm font-medium text-gray-700">
            Product ID
            <input
              type="number"
              name="id"
              value={product.id}
              onChange={handleChange}
              placeholder="Enter the product ID"
              min="21"
              step="1"
              required
              className="rounded border border-gray-300 p-2 font-normal outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </label>

          <label className="grid gap-1 text-sm font-medium text-gray-700">
            Title
            <input
              type="text"
              name="title"
              value={product.title}
              onChange={handleChange}
              placeholder="Enter the product title"
              required
              className="rounded border border-gray-300 p-2 font-normal outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </label>

          <label className="grid gap-1 text-sm font-medium text-gray-700">
            Price
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              placeholder="Enter the price"
              min="0"
              step="0.01"
              required
              className="rounded border border-gray-300 p-2 font-normal outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </label>

          <label className="grid gap-1 text-sm font-medium text-gray-700">
            Category
            <input
              type="text"
              name="category"
              value={product.category}
              onChange={handleChange}
              placeholder="Enter the product category"
              required
              className="rounded border border-gray-300 p-2 font-normal outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </label>

          <label className="grid gap-1 text-sm font-medium text-gray-700">
            Image URL
            <input
              type="url"
              name="image"
              value={product.image}
              onChange={handleChange}
              placeholder="https://example.com/product.jpg"
              required
              className="rounded border border-gray-300 p-2 font-normal outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </label>

          <label className="grid gap-1 text-sm font-medium text-gray-700">
            Description
            <textarea
              name="description"
              value={product.description}
              onChange={handleChange}
              placeholder="Enter a product description"
              required
              rows={4}
              className="resize-y rounded border border-gray-300 p-2 font-normal outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </label>

          {message && (
            <p
              role="status"
              className={`rounded p-3 text-sm ${
                message.includes("successfully")
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 rounded bg-green-500 px-4 py-2 font-semibold text-white transition hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Adding product..." : "Add Product"}
          </button>
        </div>
      </form>
    </main>
  );
};

export default AddProduct;
