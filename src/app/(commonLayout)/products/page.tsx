import Product from "@/components/product";
import { IProduct } from "@/types/productTypes";

const ProductsPage = async () => {
  const res = await fetch("http://localhost:5000/products", {
    // next: { revalidate: 10 }, revalidate every 10 seconds and rebuild the page with new data
    cache: "no-store", // to fetch new data on every request and not use cache
  });
  const products = await res.json();

  return (
    <div>
      <h1 className="text-4xl font-semibold text-blue-600 text-center mt-5">
        All Products
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mx-10 mt-10">
        {products.map((product: IProduct) => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
