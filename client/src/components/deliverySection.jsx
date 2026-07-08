import { useState } from "react";
import { fetchOrdersByStatus, updateOrderStatus } from "../services/api.js";

// Delivery person screen
// Allows delivery personnel to view ready orders and mark them as delivered
function DeliverySection() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  // Load all orders that are ready for delivery
  async function loadReadyOrders() {
    setError("");

    try {
      const readyOrders = await fetchOrdersByStatus("ready");
      setOrders(readyOrders);
    } catch (err) {
      setError(err.message);
    }
  }

  // Mark an order as delivered
  async function markDelivered(orderId) {
    setError("");

    try {
      await updateOrderStatus(orderId, "delivered");
      await loadReadyOrders();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="card">
      <h2>Delivery Person</h2>

      <button type="button" onClick={loadReadyOrders}>
        Load Ready Orders
      </button>

      <div data-testid="delivery-orders">
        {orders.length === 0 ? (
          <p>No ready orders loaded.</p>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order.id}>
              <h3>Order {order.id}</h3>

              <p>Customer: {order.customerName}</p>
              <p>Phone: {order.phone}</p>
              <p>Address: {order.deliveryAddress}</p>
              <p>Status: {order.status}</p>

              <button
                type="button"
                onClick={() => markDelivered(order.id)}
              >
                Mark as Delivered
              </button>
            </div>
          ))
        )}
      </div>

      {error && <p className="error">{error}</p>}
    </section>
  );
}

export default DeliverySection;