const ApiError = require("./apiError");
const { findPizza, findSize, findTopping } = require("./priceService");

const PERSONAL_RULE_MAX_TOPPINGS = 2;

// Validate that a required text field is not empty
function validateRequiredString(value, fieldName) {
  if (!value || typeof value !== "string" || value.trim().length === 0) {
    throw new ApiError(400, `${fieldName} is required`);
  }
}

// Validate the order request before creating a new order
function validateOrderRequest(body) {
  const { customerName, phone, deliveryAddress, pizzas } = body;

  validateRequiredString(customerName, "customerName");
  validateRequiredString(phone, "phone");
  validateRequiredString(deliveryAddress, "deliveryAddress");

  if (!Array.isArray(pizzas) || pizzas.length === 0) {
    throw new ApiError(400, "At least one pizza is required");
  }

  pizzas.forEach((pizza, index) => {
    if (!pizza || typeof pizza !== "object") {
      throw new ApiError(400, `Pizza at index ${index} is invalid`);
    }

    if (!findPizza(pizza.pizzaId)) {
      throw new ApiError(400, `Invalid pizzaId at index ${index}`);
    }

    if (!findSize(pizza.sizeId)) {
      throw new ApiError(400, `Invalid sizeId at index ${index}`);
    }

    const toppingIds = pizza.toppingIds || [];

    if (!Array.isArray(toppingIds)) {
      throw new ApiError(400, `toppingIds at index ${index} must be an array`);
    }

    if (toppingIds.length > 3) {
      throw new ApiError(400, "A pizza cannot have more than three toppings");
    }

    // Personal rule 0: each pizza can have up to two toppings
    if (toppingIds.length > PERSONAL_RULE_MAX_TOPPINGS) {
      throw new ApiError(
        400,
        "Personal rule 0: a pizza can have up to two toppings only"
      );
    }

    toppingIds.forEach((toppingId) => {
      if (!findTopping(toppingId)) {
        throw new ApiError(
          400,
          `Invalid toppingId '${toppingId}' at index ${index}`
        );
      }
    });
  });
}

module.exports = {
  validateOrderRequest
};