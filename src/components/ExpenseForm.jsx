import { useState } from "react";

export default function ExpenseForm({ onSubmit }) {
    const initialForm = {
        title: "",
        amount: "",
        category: "General",
        date: "",
    };

    const [form, setForm] = useState(initialForm);

    function handleChange(event) {
        const name = event.target.name;   
        const value = event.target.value; 

        setForm({ ...form, [name]: value });
    }

    function handleSubmit(event) {
        event.preventDefault(); 
        if (!form.title || !form.amount) return;

        onSubmit({
            title: form.title,
            amount: Number(form.amount),
            category: form.category,
            date: form.date || new Date().toISOString().slice(0, 10),
        });

        setForm(initialForm);
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <div className="form-row">
                <label htmlFor="title">Descripción</label>
                <input
                id="title"
                name="title"
                type="text"
                placeholder="Ej: Almuerzo"
                value={form.title}
                onChange={handleChange}
                required
                />
            </div>
            <div className="form-row">
                <label htmlFor="amount">Monto</label>
                <input
                id="amount"
                name="amount"
                type="number"
                placeholder="Ej: 25000"
                value={form.amount}
                onChange={handleChange}
                required
                />
            </div>
            <div className="form-row">
                <label htmlFor="category">Categoría</label>
                <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                >
                <option>Comida</option>
                <option>Transporte</option>
                <option>Servicios</option>
                <option>Ocio</option>
                <option>General</option>
                </select>
            </div>
            <div className="form-row">
                <label htmlFor="date">Fecha</label>
                <input
                id="date"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                required
                />
            </div>
            <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                Guardar
                </button>
            </div>
        </form>
    );
}
