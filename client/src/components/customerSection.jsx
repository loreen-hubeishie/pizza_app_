import { useEffect, useState } from "react";
import { createOrder, fetchMenu, fetchOrderById } from "../services/api.js";

// Customer screen
// Allows customers to view the menu, build an order, pay and track order status
function CustomerSection() {
  const [menu, setMenu] = useState(null);
  const [selectedPizzaId, setSelectedPizzaId] = useState("");
  const [selectedSizeId, setSelectedSizeId] = useState("");
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [cart, setCart] = useState([]);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");

  const [confirmation, setConfirmation] = useState(null);
  const [trackOrderId, setTrackOrderId] = useState("");
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [error, setError] = useState("");

  // Load the menu from the server when the screen opens
  useEffect(() => {
    fetchMenu()
      .then((data) => {
        setMenu(data);
        setSelectedPizzaId(data.pizzas[0]?.id || "");
        setSelectedSizeId(data.sizes[0]?.id || "");
      })
      .catch((err) => setError(err.message));
  }, []);

  if (!menu) {
    return (
      <section>
        <h2>Customer</h2>
        <p>Loading menu...</p>
      </section>
    );
  }

  // Add or remove a topping, while applying personal rule 0 on the client side
  function toggleTopping(toppingId) {
    setSelectedToppings((current) => {
      if (current.includes(toppingId)) {
        return current.filter((id) => id !== toppingId);
      }

      if (current.length >= 2) {
        setError("Personal rule 0: You can choose up to two toppings per pizza.");
        return current;
      }

      setError("");
      return [...current, toppingId];
    });
  }

  // Add the selected pizza to the cart
  function addToCart() {
    setError("");

    if (!selectedPizzaId || !selectedSizeId) {
      setError("Please choose pizza and size.");
      return;
    }

    const pizza = menu.pizzas.find((item) => item.id === selectedPizzaId);
    const size = menu.sizes.find((item) => item.id === selectedSizeId);
    const toppings = selectedToppings.map((id) =>
      menu.toppings.find((item) => item.id === id)
    );

    setCart((current) => [
      ...current,
      {
        pizzaId: selectedPizzaId,
        sizeId: selectedSizeId,
        toppingIds: selectedToppings,
        displayName: `${pizza.name} - ${size.name}`,
        toppingsDisplay: toppings.map((item) => item.name).join(", ") || "No toppings"
      }
    ]);

    setSelectedToppings([]);
  }

  // Calculate an estimated total for display only
  function calculateEstimatedTotal() {
    return cart.reduce((sum, item) => {
      const pizza = menu.pizzas.find((p) => p.id === item.pizzaId);
      const size = menu.sizes.find((s) => s.id === item.sizeId);

      const toppingsTotal = item.toppingIds.reduce((total, toppingId) => {
        const topping = menu.toppings.find((t) => t.id === toppingId);
        return total + topping.price;
      }, 0);

      return sum + pizza.price + size.price + toppingsTotal;
    }, 0);
  }

  // Send the order to the server after simulated payment
  async function handleCheckout() {
    setError("");
    setConfirmation(null);

    try {
      const createdOrder = await createOrder({
        customerName,
        phone,
        deliveryAddress,
        pizzas: cart.map((item) => ({
          pizzaId: item.pizzaId,
          sizeId: item.sizeId,
          toppingIds: item.toppingIds
        }))
      });

      setConfirmation(createdOrder);
      setCart([]);
      setCustomerName("");
      setPhone("");
      setDeliveryAddress("");
    } catch (err) {
      setError(err.message);
    }
  }

  // Get order status from the server by order ID
  async function handleTrackOrder() {
    setError("");
    setTrackedOrder(null);

    try {
      const order = await fetchOrderById(trackOrderId);
      setTrackedOrder(order);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="card">
      <h2>Customer</h2>

      <div data-testid="menu-list">
        <h3>Menu</h3>

        <ul>
          {menu.pizzas.map((pizza) => (
            <li key={pizza.id}>
              {pizza.name} - ₪{pizza.price}
            </li>
          ))}
        </ul>

        <label>
          Pizza:
          <select
            value={selectedPizzaId}
            onChange={(e) => setSelectedPizzaId(e.target.value)}
          >
            {menu.pizzas.map((pizza) => (
              <option key={pizza.id} value={pizza.id}>
                {pizza.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Size:
          <select
            value={selectedSizeId}
            onChange={(e) => setSelectedSizeId(e.target.value)}
          >
            {menu.sizes.map((size) => (
              <option key={size.id} value={size.id}>
                {size.name} (+₪{size.price})
              </option>
            ))}
          </select>
        </label>

        <fieldset>
          <legend>Toppings - up to 2</legend>

          {menu.toppings.map((topping) => (
            <label key={topping.id} className="checkbox-label">
              <input
                type="checkbox"
                checked={selectedToppings.includes(topping.id)}
                onChange={() => toggleTopping(topping.id)}
              />
              {topping.name} (+₪{topping.price})
            </label>
          ))}
        </fieldset>

        <button type="button" onClick={addToCart}>
          Add to Cart
        </button>
      </div>

      <div data-testid="cart">
        <h3>Cart</h3>

        {cart.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          <ul>
            {cart.map((item, index) => (
              <li key={`${item.pizzaId}-${index}`}>
                {item.displayName} | Toppings: {item.toppingsDisplay}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div data-testid="order-summary-panel">
        <h3>Order Summary</h3>
        <p>Items: {cart.length}</p>
        <p>Estimated total: ₪{calculateEstimatedTotal()}</p>
      </div>

      <h3>Checkout</h3>

      <input
        placeholder="Customer name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />

      <input
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        placeholder="Delivery address"
        value={deliveryAddress}
        onChange={(e) => setDeliveryAddress(e.target.value)}
      />

      <button
        type="button"
        data-testid="checkout-button"
        onClick={handleCheckout}
      >
        Simulate Payment and Create Order
      </button>

      {confirmation && (
        <div data-testid="order-confirmation" className="success">
          <h3>Order Created Successfully</h3>
          <p>Order number: {confirmation.id}</p>
          <p>Status: {confirmation.status}</p>
          <p>Payment status: {confirmation.paymentStatus}</p>
          <p>Final price from server: ₪{confirmation.totalPrice}</p>
        </div>
      )}

      <h3>Track Order</h3>

      <input
        placeholder="Order ID"
        value={trackOrderId}
        onChange={(e) => setTrackOrderId(e.target.value)}
      />

      <button type="button" onClick={handleTrackOrder}>
        Track
      </button>

      {trackedOrder && (
        <p>
          Order {trackedOrder.id} status: {trackedOrder.status}
        </p>
      )}

      {error && <p className="error">{error}</p>}
    </section>
  );
}

export default CustomerSection;