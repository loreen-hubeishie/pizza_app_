const API_BASE_URL = "http://localhost:3001";

// Send an HTTP request to the server and handle errors
async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

// Get the menu from the server
export function fetchMenu() {
  return request("/api/menu");
}

// Send a new order to the server
export function createOrder(orderData) {
  return request("/api/orders", {
    method: "POST",
    body: JSON.stringify(orderData)
  });
}

// Get one order by ID
export function fetchOrderById(orderId) {
  return request(`/api/orders/${orderId}`);
}

// Get orders filtered by status
export function fetchOrdersByStatus(status) {
  return request(`/api/orders?status=${status}`);
}

// Update the status of an order
export function updateOrderStatus(orderId, status) {
  return request(`/api/orders/${orderId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status })
  });
}