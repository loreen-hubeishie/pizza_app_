const ApiError = require("./apiError");
const {
  getAllOrders,
  addOrder,
  findOrderById
} = require("../data/ordersStore");

const { validateOrderRequest } = require("./validationService");
const { calculateOrderTotal } = require("./priceService");

const validStatuses = ["new", "preparing", "ready", "delivered"];

const allowedTransitions = {
  new: "preparing",
  preparing: "ready",
  ready: "delivered",
  delivered: null
};

// Create a new order after validation and price calculation
function createOrder(body) {
  validateOrderRequest(body);

  const { pricedPizzas, totalPrice } = calculateOrderTotal(body.pizzas);

  const order = {
    id: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,

    customerName: body.customerName.trim(),
    phone: body.phone.trim(),
    deliveryAddress: body.deliveryAddress.trim(),

    pizzas: pricedPizzas,

    totalPrice,
    status: "new",
    paymentStatus: "paid",
    createdAt: new Date().toISOString()
  };

  return addOrder(order);
}

// Return one order by its ID or throw 404 if it does not exist
function getOrderById(id) {
  const order = findOrderById(id);

  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  return order;
}

// Return all orders, or only orders with a specific status
function getOrdersByStatus(status) {
  const orders = getAllOrders();

  if (!status) {
    return orders;
  }

  return orders.filter((order) => order.status === status);
}

// Update order status only if the transition is legal
function updateOrderStatus(id, status) {
  if (!status || typeof status !== "string") {
    throw new ApiError(400, "status is required");
  }

  if (!validStatuses.includes(status)) {
    throw new ApiError(400, "Invalid status");
  }

  const order = getOrderById(id);

  const expectedNextStatus = allowedTransitions[order.status];

  if (expectedNextStatus !== status) {
    throw new ApiError(
      409,
      `Invalid status transition from '${order.status}' to '${status}'`
    );
  }

  order.status = status;

  return order;
}

module.exports = {
  createOrder,
  getOrderById,
  getOrdersByStatus,
  updateOrderStatus
};