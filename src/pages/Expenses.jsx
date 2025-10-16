import { useExpenses } from "../context/ExpensesContext";
import ExpenseCard from "../components/ExpenseCard";
import { Link } from "react-router-dom";

export default function Expenses() {
  const { expenses, removeExpense } = useExpenses();

  let total = 0;
  for (let i = 0; i < expenses.length; i++) {
    total += Number(expenses[i].amount) || 0;
  }

  if (expenses.length === 0) {
    return (
      <main className="page-expenses">
        <header className="expenses-header">
          <h2>Gastos</h2>
          <ul className="stats">
            <li>Movimientos: 0</li>
            <li>Total: $0.00</li>
          </ul>
        </header>
        <p className="empty">Aún no cargaste gastos. Andá a <strong>Agregar</strong> para crear el primero.</p>
      </main>
    );
  }

  return (
    <main className="page-expenses">
      <header className="expenses-header">
        <h2>Gastos</h2>
        <ul className="stats">
          <li>Movimientos: {expenses.length}</li>
          <li>Total: ${total.toFixed(2)}</li>
        </ul>
      </header>

      <section className="grid-expenses">
        {expenses.map((e) => (
          <ExpenseCard key={e.id} expense={e} onDelete={removeExpense} />
        ))}
      </section>
    </main>
  );
}
