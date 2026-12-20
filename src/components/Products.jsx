import { useState } from "react";
import ProductCard from "./ProductCard";
import Cart from "./Cart";

const Products = ({ products, cart, handleAddToCart, handleRemove, handleCheckout }) => {
  // products section is visible by default
  const [showCart, setShowCart] = useState(false);

  const activeBtn = "bg-gradient text-white font-bold shadow-[0px_3px_8px_rgba(97,7,236,0.3)]";
  const normalBtn = "text-[#25065D] font-medium";

  return (
    <section id="products" className="bg-white">
      <div className="max-w-[1200px] mx-auto px-4 xl:px-0 py-20 md:py-[120px] flex flex-col gap-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-[#101727] font-extrabold text-4xl md:text-5xl">Premium Digital Tools</h2>
          <p className="text-[#627382] text-base leading-5 max-w-[600px]">
            Choose from our curated collection of premium digital products designed to boost your productivity and creativity.
          </p>

          {/* toggle buttons */}
          <div className="flex bg-white border border-[#F6F6F6] rounded-full p-1">
            <button
              onClick={() => setShowCart(false)}
              className={`w-[120px] h-[50px] rounded-full text-base cursor-pointer ${showCart ? normalBtn : activeBtn}`}
            >
              Products
            </button>
            <button
              onClick={() => setShowCart(true)}
              className={`w-[120px] h-[50px] rounded-full text-base cursor-pointer ${showCart ? activeBtn : normalBtn}`}
            >
              Cart ({cart.length})
            </button>
          </div>
        </div>

        {showCart ? (
          <Cart cart={cart} handleRemove={handleRemove} handleCheckout={handleCheckout} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                handleAddToCart={handleAddToCart}
                isAdded={cart.some((item) => item.id === product.id)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
