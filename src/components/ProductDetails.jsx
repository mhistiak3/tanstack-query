import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";
import Loading from "./Loading";

const getProductDetails = async ({ queryKey }) => {
  const response = await api.get(`/${queryKey[0]}/${queryKey[1]}`);
  return response.data;
};
const ProductDetails = ({ productId }) => {
  const {
    data: product,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["products", productId],
    queryFn: getProductDetails,
    retry: false,
  });
  if (!productId) {
    return (
      <div className="w-1/2 p-8">
        <h2 className="text-2xl font-bold">Select a Product</h2>
        <p>Click on a product from the list to see the details.</p>
      </div>
    );
  }
  if (isLoading) return <Loading />;
  if (error) return <div>Error loading product details: {error.message}</div>;

  const {
    title,
    long_description: description,
    price,
    thumbnail,
    category,
    brand,
    rating,
  } = product || {};
  return (
    <div className="sm:w-1/2 p-8" id="details">
      <div className="bg-white overflow-hidden ">
        
        <img
          className="w-full h-100 object-cover"
          src={thumbnail}
          alt={title}
        />
        <div className="pt-6">
          <h2 className="text-3xl font-bold mb-2">{title}</h2>
          <p className="text-gray-700 text-base mb-4">{description}</p>
          <div className="flex justify-between items-center mb-4">
            <span className="text-3xl font-bold text-gray-900">${price}</span>
            <span className="text-sm text-white bg-blue-500 px-3 py-1 rounded-full">
              {category}
            </span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>
              Brand: <span className="font-semibold">{brand}</span>
            </span>
            <span>
              Rating: <span className="font-semibold">{rating} / 5</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
