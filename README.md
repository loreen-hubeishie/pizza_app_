# Pizza App - Homework 2

## Student Details

Student 1 Full Name: Loreen Hubeishie 
Student 1 ID: 212205090

Student 2 Full Name: Keren Gliner
Student 2 ID: 318738846

Repository link: 
https://github.com/loreen-hubeishie/pizza_app_.git

git@github.com:loreen-hubeishie/pizza_app_.git

## Project Description

This project implements a pizza ordering system based on the UML design from Homework 1.

Technologies:
- Node.js + Express
- REST API
- React (Vite)

The system includes three user roles:
- Customer
- Restaurant Employee
- Delivery Person

Orders are stored in memory (no database).

## Project Structure

```text
pizza_app_212205090/
├── server/
│   ├── package.json
│   ├── server.js
│   ├── data/
│   │   ├── menu.js
│   │   └── ordersStore.js
│   ├── routes/
│   │   ├── menuRoutes.js
│   │   └── orderRoutes.js
│   └── services/
│       ├── apiError.js
│       ├── orderService.js
│       ├── priceService.js
│       └── validationService.js
│
├── client/
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── style.css
│       ├── components/
│       │   ├── customerSection.jsx
│       │   ├── employeeSection.jsx
│       │   └── deliverySection.jsx
│       └── services/
│           └── api.js
│
└── README.md
```

## How to Run the Server

```bash
cd server
npm install
npm start
```

The server runs on:

```text
http://localhost:3001
```

The server uses the environment variable `PORT`. If `PORT` is not defined, it uses port `3001`.

## How to Run the Client

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

The client usually runs on:

```text
http://localhost:5173
```

## API Endpoints

```text
GET    /api/menu
POST   /api/orders
GET    /api/orders/:id
GET    /api/orders?status=<status>
PATCH  /api/orders/:id/status
```
All responses are returned in JSON format.

## Price Calculation

The total price is calculated only on the server in:

```text
server/services/priceService.js
```

The client displays an estimated price for the user, but the final price after checkout comes from the server.

The reason is that the server is the source of truth. The client can be changed by the user, so the server must validate the order and calculate the correct price using the menu data.

## Personal Rule

The personal rule is based on the last digit `0`:

```text
A customer can choose up to two toppings for each pizza.
```

This rule is implemented on the server in:

```text
server/services/validationService.js
```

The client also prevents choosing more than two toppings for better user experience, but the important validation is on the server.

## Changes from Homework 1 UML

The main design from Homework 1 was kept.

Small implementation changes:

- A menu data module was added in the server.
- OrderService, PriceService and ValidationService were added to keep the code organized.
- There is no real Payment class or external payment service because the assignment requires simulated payment only.

These changes were made to implement the system in a simple and clear way.

## Questions

### 1. What is the difference between the client side and the server side in your system?

The client side is the React application that the users interact with. It displays the menu, shopping cart, order form and order status.
The server side is the Node.js and Express API. It validates requests, calculates prices, stores orders in memory and updates their status.

### 2. Where is the total price calculated and why?

The total price is calculated on the server in `priceService.js`.
This is because the server is the source of truth. The system must not trust a total price sent from the browser.

### 3. What happens when a customer sends an invalid order?

The server returns status code `400` with an error message. The order is not saved.
Examples include missing customer information, invalid pizza, size or topping IDs, or selecting more than two toppings.

### 4. What happens after the simulated payment succeeds?

The server creates the order, saves it in memory, sets the payment status to `paid`, sets the order status to `new`, and returns an order confirmation with the order ID and final price.

### 5. What is your personal rule?

The personal rule is rule 0:
A customer can choose up to two toppings for each pizza.

### 6. What was the most challenging part of the exercise?

The most challenging part was connecting the React client to the Express server and making sure that validation and price calculation were performed only on the server.

### 7. What is one design decision you made and why?

One design decision we made was to separate the server logic into different services such as validation, pricing and order management. This makes the code easier to read, maintain and extend.