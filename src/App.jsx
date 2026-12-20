import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Stats from "./components/Stats";
import Products from "./components/Products";
import Steps from "./components/Steps";
import Pricing from "./components/Pricing";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";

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
      toast.warning(`${product.name} is already in your cart`);
      return;
    }
    const newCart = [...cart, product];
    setCart(newCart);
    toast.success(`${product.name} added to cart`);
  };

  // remove one product from the cart
  const handleRemove = (product) => {
    const newCart = cart.filter((item) => item.id !== product.id);
    setCart(newCart);
    toast.error(`${product.name} removed from cart`);
  };

  // clear the cart
  const handleCheckout = () => {
    setCart([]);
    toast.success("Order placed successfully! Thank you for your purchase.");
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
        handleRemove={handleRemove}
        handleCheckout={handleCheckout}
      />
      <Steps />
      <Pricing />
      <CallToAction />
      <Footer />
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default App;
