import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";
import Error from "./Error";
import Loading from "./Loading";
import ProductCard from "./ProductCard";

const getProducts = async ({ queryKey }) => {
  const response = await api.get(`/${queryKey[0]}`);
  return response.data;
};
const ProductList = () => {
  const {
    data: products,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
    retry: false,
    refetchInterval: 30000, // 30 seconds
  });

  if (isLoading) return <Loading />;
  if (error) return <Error message={error.message} />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Product List</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
