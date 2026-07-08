// Store all orders in memory during the server runtime
const orders = [];

// Return all saved orders
function getAllOrders() {
  return orders;
}

// Save a new order in memory
function addOrder(order) {
  orders.push(order);
  return order;
}

// Find an order by its unique ID
function findOrderById(id) {
  return orders.find((order) => order.id === id);
}

module.exports = {
  getAllOrders,
  addOrder,
  findOrderById
};