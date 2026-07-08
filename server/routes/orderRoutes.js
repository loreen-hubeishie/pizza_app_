const express = require("express");

const {
  createOrder,
  getOrderById,
  getOrdersByStatus,
  updateOrderStatus
} = require("../services/orderService");

const router = express.Router();

// Create a new order
router.post("/", (req, res, next) => {
  try {
    const order = createOrder(req.body);
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
});

// Return all orders or filter them by status
router.get("/", (req, res, next) => {
  try {
    const orders = getOrdersByStatus(req.query.status);
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
});

// Return one order by its ID
router.get("/:id", (req, res, next) => {
  try {
    const order = getOrderById(req.params.id);
    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
});

// Update the status of an existing order
router.patch("/:id/status", (req, res, next) => {
  try {
    const updatedOrder = updateOrderStatus(
      req.params.id,
      req.body.status
    );

    res.status(200).json(updatedOrder);
  } catch (error) {
    next(error);
  }
});

module.exports = router;