import CustomerSection from "./components/customerSection.jsx";
import EmployeeSection from "./components/employeeSection.jsx";
import DeliverySection from "./components/deliverySection.jsx";

// Render the main sections of the pizza ordering system
function App() {
  return (
    <main>
      <h1>Pizza Ordering System</h1>

      <CustomerSection />
      <EmployeeSection />
      <DeliverySection />
    </main>
  );
}

export default App;