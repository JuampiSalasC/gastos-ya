import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Expenses from "./pages/Expenses";
import AddExpense from "./pages/AddExpense";
import { ExpensesProvider } from "./context/ExpensesContext";

export default function App() {
  return (
    <ExpensesProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/add" element={<AddExpense />} />
      </Routes>
    </ExpensesProvider>
  );
}
