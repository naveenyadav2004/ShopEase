
import { useContext } from "react";
import { CartContext } from "../context/cartcontext";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="products">
      <h1>My Shopping Cart 🛒</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div className="product-card" key={index}>
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>

              <button onClick={() => removeFromCart(index)}>
                Remove
              </button>
            </div>
          ))}

          <h2>Total Amount: ₹{total}</h2>
        </>
      )}
    </div>
  );
}

export default Cart;
