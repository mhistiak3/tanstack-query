import { useState } from "react";
import AddProduct from "./components/AddProduct";
import ProductDetails from "./components/ProductDetails";
import ProductList from "./components/ProductList";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(1);

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
  };

  return (
    <section>
      <AddProduct />
      <div className="flex sm:flex-row flex-col">
        <ProductList onProductSelect={handleProductSelect} />
        <ProductDetails productId={selectedProduct} />
      </div>
    </section>
  );
}

export default App;
