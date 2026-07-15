import { useState } from "react";
import "./addToCart.css";

function AddToCart() {
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mouse", price: 1000 },
    { id: 3, name: "Keyboard", price: 2000 },
    { id: 4, name: "camera", price: 800 },
    { id: 5, name: "mouse pad", price: 300 },
  ];

  const addToCart = (product) => {
    const item = cart.find((p) => p.id === product.id);
    if (item) {
      setCart(
        cart.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p,
        ),
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const totalCost = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <h2>Products</h2>
      {products.map((prod) => (
        <div key={prod.id}>
          <p>
            {prod.name} ₹{prod.price}
          </p>
          <button onClick={() => addToCart(prod)}>Add to cart</button>
        </div>
      ))}
      <hr />
      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          {item.name} - Qty: {item.quantity}
        </div>
      ))}
      <h3>Total Items: {totalItems}</h3>
      <h3>Total Price: ₹{totalCost}</h3>
    </>
  );
}

export default AddToCart;