import { Link } from "react-router-dom";

export default function ExpenseCard({ expense, onDelete }) {
  return (
    <article className="expense-card">
      <h4 className="expense-title">{expense.title}</h4>
      <p className="expense-amount">${Number(expense.amount).toFixed(2)}</p>
      <p className="expense-category">{expense.category}</p>
      <p className="expense-date">{expense.date}</p>
      <div className="expense-actions">
        <button className="btn-danger" onClick={() => onDelete(expense.id)}>
          Borrar
        </button>
      </div>
    </article>
  );
}
