import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../utils/api";

const deleteProduct = async ({ queryKey }) => {
  await api.delete(`/${queryKey[0]}/${queryKey[1]}`);
};

const ProductCard = ({ product, onProductSelect }) => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["products"] });
      alert("Product deleted successfully");
    },
  });

  const { title, description, price, thumbnail, category } = product;

  
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden relative">
      <button
        className="absolute top-2 right-2 bg-red-500 text-white px-4 py-2 rounded"
        onClick={() => mutation.mutate({ queryKey: ["products", product.id] })}
      >
        Delete
      </button>
      <img
        className="w-full h-48 object-cover"
        src={thumbnail}
        alt={title}
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
        <div className="mt-4 flex justify-between items-center">
          <span className="text-xl font-bold">${price}</span>
          <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full">
            {category}
          </span>
        </div>
      </div>
      <a
        href="#details"
        className="w-full block bg-blue-500 text-white p-2 rounded-b-lg text-center"
        onClick={() => onProductSelect(product.id)}
      >
        View Details
      </a>
    </div>
  );
};

export default ProductCard;
