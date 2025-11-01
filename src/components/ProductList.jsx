import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";
import Error from "./Error";
import Loading from "./Loading";
import ProductCard from "./ProductCard";
import { useState } from "react";

const getProducts = async ({ queryKey }) => {
  const response = await api.get(
    `/${queryKey[0]}?_page=${queryKey[1].page}&_per_page=6`
  );
  return response.data;
};
const ProductList = ({ onProductSelect }) => {
  const [page, setPage] = useState(1);
  const {
    data: products,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["products", { page }],
    queryFn: getProducts,
    retry: false,
    refetchInterval: 30000, // 30 seconds
  });

  if (isLoading) return <Loading />;
  if (error) return <Error message={error.message} />;

  

  return (
    <div className="sm:w-1/2 p-4 sm:overflow-y-auto sm:h-screen">
      <h1 className="text-3xl font-bold mb-8">Product List</h1>
      <div className="space-y-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {products?.data?.map((product) => (
          <div key={product.id}>
            <ProductCard product={product} onProductSelect={onProductSelect} />
          </div>
        ))}
      </div>
      {/* pagination */}
      <div className="flex justify-between mt-8">
        <button
          onClick={() => setPage(products.prev)}
          disabled={products.prev ? false : true}
          className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={() => setPage(products.next)}
          disabled={products.next ? false : true}
          className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductList;
