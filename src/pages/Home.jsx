import { useExpenses } from "../context/ExpensesContext";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

export default function Home() {
  const { expenses } = useExpenses();

  const sumsByCat = {};
  for (let i = 0; i < expenses.length; i++) {
    const cat = expenses[i].category || "General";
    const amt = Number(expenses[i].amount) || 0;
    if (!sumsByCat[cat]) sumsByCat[cat] = 0;
    sumsByCat[cat] += amt;
  }

  const data = Object.keys(sumsByCat).map((cat) => ({
    name: cat,
    value: sumsByCat[cat],
  }));

  let total = 0;
  for (let i = 0; i < expenses.length; i++) {
    total += Number(expenses[i].amount) || 0;
  }

  const COLORS = ["red", "blue", "green", "orange", "purple"];

  if (expenses.length === 0) {
    return (
      <main className="page-home">
        <h2 className="home-title">Inicio</h2>
        <p>Cantidad de gastos: 0</p>
        <p>Total: $0.00</p>
        <p>Cargá un gasto para ver el gráfico acá.</p>
      </main>
    );
  }

  return (
    <main className="page-home">
      <h2 className="home-title">Inicio</h2>

      <section className="home-grid">
        <article className="home-card">
          <h3 className="card-title">Resumen</h3>

          <ul className="resume">
            <li>
              <span className="resume-label">Movimientos</span>
              <span className="resume-value">{expenses.length}</span>
            </li>
            <li>
              <span className="resume-label">Total gastado</span>
              <span className="resume-value">${total}</span>
            </li>
          </ul>

          <h4 className="card-subtitle">Categorías</h4>
          <ul className="cat-list">
            {data.map((d, i) => {
              let color = COLORS[i];
              if (!color) {
                color = COLORS[0];
              }
              return (
                <li key={d.name} className="cat-item">
                  <span className="dot" style={{ background: color }} />
                  <span className="cat-name">{d.name}</span>
                  <span className="cat-value">${d.value}</span>
                </li>
              );
            })}
          </ul>
        </article>

        <article className="home-card">
          <h3 className="card-title">Distribución por categoría</h3>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100}>
                  {data.map((entry, i) => {
                    let color = COLORS[i];
                    if (!color) {
                      color = COLORS[0];
                    }
                    return <Cell key={entry.name} fill={color} />;
                  })}
                </Pie>
                <Tooltip formatter={(v, n) => [`$${Number(v)}`, n]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>
    </main>
  );
}
