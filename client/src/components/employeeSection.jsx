import { useState } from "react";
import { fetchOrdersByStatus, updateOrderStatus } from "../services/api.js";

// Restaurant employee screen
// Allows employees to view active orders and update their status
function EmployeeSection() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  // Load orders that are new or currently being prepared
  async function loadActiveOrders() {
    setError("");

    try {
      const newOrders = await fetchOrdersByStatus("new");
      const preparingOrders = await fetchOrdersByStatus("preparing");

      setOrders([...newOrders, ...preparingOrders]);
    } catch (err) {
      setError(err.message);
    }
  }

  // Move an order to the next valid status
  async function updateStatus(order) {
    setError("");

    const nextStatus = order.status === "new" ? "preparing" : "ready";

    try {
      await updateOrderStatus(order.id, nextStatus);
      await loadActiveOrders();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="card">
      <h2>Restaurant Employee</h2>

      <button type="button" onClick={loadActiveOrders}>
        Load Active Orders
      </button>

      <div data-testid="employee-orders">
        {orders.length === 0 ? (
          <p>No active orders loaded.</p>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order.id}>
              <h3>Order {order.id}</h3>
              <p>Customer: {order.customerName}</p>
              <p>Phone: {order.phone}</p>
              <p>Total price: ₪{order.totalPrice}</p>
              <p>Status: {order.status}</p>

              <ul>
                {order.pizzas.map((pizza, index) => (
                  <li key={`${order.id}-${index}`}>
                    {pizza.pizzaName} - {pizza.sizeName} - ₪{pizza.itemTotal}
                  </li>
                ))}
              </ul>

              <button type="button" onClick={() => updateStatus(order)}>
                Move to {order.status === "new" ? "preparing" : "ready"}
              </button>
            </div>
          ))
        )}
      </div>

      {error && <p className="error">{error}</p>}
    </section>
  );
}

export default EmployeeSection;