import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import api from "../utils/api";

const AddProduct = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productData, setProductData] = useState({
    title: "",
    description: "",
    price: "",
    thumbnail: "",
    category: "",
    rating: 5,
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newProduct) => {
      api.post("/products", newProduct);
    },
    onSuccess: (data, variables, context) => {
        console.log(context);
        
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onMutate: async (newProduct) => {
      await queryClient.cancelQueries({ queryKey: ["products"] });
      const previousProducts = queryClient.getQueryData(["products"]);
      queryClient.setQueryData(["products"], (old) => [...old, newProduct]);
      return { previousProducts };
    }
  });

  const handleInputChange = (e) => {
    const { name } = e.target;
    const value =
      e.target.type === "number" ? parseFloat(e.target.value) : e.target.value;
    setProductData({ ...productData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = { ...productData, id: crypto.randomUUID().toString() };
    mutation.mutate(newProduct);
    setIsModalOpen(false);
  };

  if(mutation.isLoading){
    return <div className="p-4">Adding product...</div>
  }

  if (mutation.isError) {
    return <div className="p-4">Error adding product: {mutation.error.message}</div>;
  }

  return (
    <div className="p-4">
      <button
        onClick={() => setIsModalOpen(true)}
        className="bg-green-500 text-white px-4 py-2 rounded mb-4"
      >
        Add Product
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6">Add a New Product</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="title"
                >
                  Title
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                  id="title"
                  type="text"
                  name="title"
                  value={productData.title}
                  onChange={handleInputChange}
                  placeholder="Product Title"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="description"
                >
                  Description
                </label>
                <textarea
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                  id="description"
                  name="description"
                  value={productData.description}
                  onChange={handleInputChange}
                  placeholder="Product Description"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="price"
                >
                  Price
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                  id="price"
                  type="number"
                  name="price"
                  value={productData.price}
                  onChange={handleInputChange}
                  placeholder="100"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="thumbnail"
                >
                  Thumbnail URL
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                  id="thumbnail"
                  type="text"
                  name="thumbnail"
                  value={productData.thumbnail}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                  required
                />
              </div>
              <div className="mb-6">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="category"
                >
                  Category
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                  id="category"
                  type="text"
                  name="category"
                  value={productData.category}
                  onChange={handleInputChange}
                  placeholder="Product Category"
                  required
                />
              </div>
              <div className="flex items-center justify-between">
                <button
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                  type="submit"
                >
                  Add Product
                </button>
                <button
                  className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddProduct;
