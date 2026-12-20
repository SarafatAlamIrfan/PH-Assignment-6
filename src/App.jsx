import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Stats from "./components/Stats";
import Products from "./components/Products";

function App() {
  const [products, setProducts] = useState([]);

  // load products from json file
  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div>
      <Navbar cartCount={0} />
      <Banner />
      <Stats />
      <Products products={products} />
    </div>
  );
}

export default App;
