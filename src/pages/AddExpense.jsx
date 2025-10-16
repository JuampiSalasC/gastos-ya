import { useNavigate } from "react-router-dom";
import ExpenseForm from "../components/ExpenseForm";
import { useExpenses } from "../context/ExpensesContext";

export default function AddExpense() {
  const { addExpense } = useExpenses();
  const navigate = useNavigate();

  function handleAddExpense(data) {
    addExpense({
      title: data.title,
      amount: data.amount,
      category: data.category,
      date: data.date,
    });
    navigate("/expenses");
  }

  return (
    <main className="page-add">
      <div className="form-card">
        <h2 className="form-title">Agregar gasto</h2>
        <ExpenseForm onSubmit={handleAddExpense} />
      </div>
      
    </main>
  );
}
