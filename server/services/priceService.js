const menu = require("../data/menu");

// Find a pizza in the menu by its ID
function findPizza(pizzaId) {
  return menu.pizzas.find((pizza) => pizza.id === pizzaId);
}

// Find a size in the menu by its ID
function findSize(sizeId) {
  return menu.sizes.find((size) => size.id === sizeId);
}

// Find a topping in the menu by its ID
function findTopping(toppingId) {
  return menu.toppings.find((topping) => topping.id === toppingId);
}

// Calculate the price of one pizza including size and toppings
function calculatePizzaPrice(pizzaRequest) {
  const pizza = findPizza(pizzaRequest.pizzaId);
  const size = findSize(pizzaRequest.sizeId);

  const toppings = (pizzaRequest.toppingIds || []).map((toppingId) =>
    findTopping(toppingId)
  );

  const toppingsTotal = toppings.reduce(
    (sum, topping) => sum + topping.price,
    0
  );

  const itemTotal = pizza.price + size.price + toppingsTotal;

  return {
    pizza: {
      pizzaId: pizza.id,
      pizzaName: pizza.name,
      basePrice: pizza.price,

      sizeId: size.id,
      sizeName: size.name,
      sizePrice: size.price,

      toppings: toppings.map((topping) => ({
        toppingId: topping.id,
        toppingName: topping.name,
        price: topping.price
      })),

      toppingsTotal,
      itemTotal
    },

    total: itemTotal
  };
}

// Calculate the total price of the full order
function calculateOrderTotal(pizzas) {
  let totalPrice = 0;

  const pricedPizzas = pizzas.map((pizzaRequest) => {
    const result = calculatePizzaPrice(pizzaRequest);
    totalPrice += result.total;
    return result.pizza;
  });

  return {
    pricedPizzas,
    totalPrice
  };
}

module.exports = {
  calculateOrderTotal,
  findPizza,
  findSize,
  findTopping
};