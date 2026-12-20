import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Stats from "./components/Stats";
import Products from "./components/Products";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  // load products from json file
  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // add a product to the cart
  const handleAddToCart = (product) => {
    const alreadyAdded = cart.find((item) => item.id === product.id);
    if (alreadyAdded) {
      return;
    }
    const newCart = [...cart, product];
    setCart(newCart);
  };

  return (
    <div>
      <Navbar cartCount={cart.length} />
      <Banner />
      <Stats />
      <Products
        products={products}
        cart={cart}
        handleAddToCart={handleAddToCart}
      />
    </div>
  );
}

export default App;
