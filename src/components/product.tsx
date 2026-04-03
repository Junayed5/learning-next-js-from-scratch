import { IProduct } from "@/types/productTypes";
import Image from "next/image";

const Product = ({ product }: { product: IProduct }) => {
  return (
    <>
      <div
        key={product.id}
        className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
      >
        {/* Image */}
        <Image
          src={`/${product.image}`}
          alt={product.title}
          width={50}
          height={60}
          className="h-48 w-full object-cover"
        />

        {/* Content */}
        <div className="p-4">
          <h2 className="text-lg font-semibold">{product.title}</h2>

          <p className="text-gray-500 text-sm mt-1">category</p>

          <p className="text-gray-700 mt-2 text-sm line-clamp-2">
            {product.description}
          </p>

          <div className="flex justify-between items-center mt-4">
            <span className="text-xl font-bold text-indigo-600">
              ${product.price}
            </span>

            <button className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700">
              Add
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;
