import { useState } from "react";
import api from "../../config/AxiosConfig";

const ProductEditModal = ({ isOpen, onClose, onSave, product }) => {
  const [form, setForm] = useState({ ...product });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen || !product) {
    return null;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const updatedProduct = {
        ...form,
        price: Number(form.price),
      };
      const response = await api.put(`/products/${product.id}`, updatedProduct);
      onSave({ ...updatedProduct, ...response.data, id: product.id });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to update the product. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-product-title"
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg bg-white p-6 shadow-xl"
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 id="edit-product-title" className="text-2xl font-bold text-gray-800">
            Edit Product
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit product dialog"
            className="rounded px-3 py-1 text-xl text-gray-600 hover:bg-gray-100"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4">
          {[
            { name: "title", label: "Title", type: "text" },
            { name: "price", label: "Price", type: "number" },
            { name: "category", label: "Category", type: "text" },
            { name: "image", label: "Image URL", type: "url" },
          ].map(({ name, label, type }) => (
            <label key={name} className="grid gap-1 text-sm font-medium text-gray-700">
              {label}
              <input
                type={type}
                name={name}
                value={form[name] ?? ""}
                onChange={handleChange}
                required
                min={type === "number" ? "0" : undefined}
                step={type === "number" ? "0.01" : undefined}
                className="rounded border border-gray-300 p-2 font-normal outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </label>
          ))}

          <label className="grid gap-1 text-sm font-medium text-gray-700">
            Description
            <textarea
              name="description"
              value={form.description ?? ""}
              onChange={handleChange}
              rows={4}
              required
              className="resize-y rounded border border-gray-300 p-2 font-normal outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </label>

          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded border border-gray-300 px-4 py-2 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="rounded bg-green-500 px-4 py-2 font-semibold text-white transition hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default ProductEditModal;