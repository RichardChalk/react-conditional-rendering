import { useState } from "react";
import { LoginStatus } from "./components/LoginStatus";
import { ProductList } from "./components/ProductList";

function App() {
  // isLoggedIn sparar om användaren är inloggad eller inte
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // showProducts sparar om produktlistan ska visas eller inte
  const [showProducts, setShowProducts] = useState(true);

  // products är en lista med produkter
  const [products, setProducts] = useState(["Laptop", "Keyboard", "Mouse"]);

  function toggleLogin() {
    setIsLoggedIn(!isLoggedIn);
  }

  function toggleProducts() {
    setShowProducts(!showProducts);
  }

  function clearProducts() {
    setProducts([]);
  }

  return (
    <div className="app">
      <h1>Conditional Rendering</h1>

      <section className="card">
        <h2>Login example</h2>

        <LoginStatus isLoggedIn={isLoggedIn} />

        <button onClick={toggleLogin}>
          {isLoggedIn ? "Log out" : "Log in"}
        </button>
      </section>

      <section className="card">
        <h2>Product example</h2>

        <button onClick={toggleProducts}>
          {showProducts ? "Hide products" : "Show products"}
        </button>

        <button onClick={clearProducts}>Clear products</button>

        {showProducts && <ProductList products={products} />}
      </section>
    </div>
  );
}

export default App;
