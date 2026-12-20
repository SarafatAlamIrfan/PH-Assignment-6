import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Stats from "./components/Stats";

function App() {
  return (
    <div>
      <Navbar cartCount={0} />
      <Banner />
      <Stats />
    </div>
  );
}

export default App;
