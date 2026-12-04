
import { useContext } from "react";
import { CartContext } from "../context/cartcontext.jsx";

function Products() {
  const { addToCart } = useContext(CartContext);

  const products = [
    { id: 1, name: "Wireless Headphones", price: 1999 },
    { id: 2, name: "Smart Watch", price: 2499 },
    { id: 3, name: "Running Shoes", price: 1799 },
    { id: 4, name: "Backpack", price: 999 }
  ];

  return (
    <div className="products">
      <h1>Our Products</h1>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
