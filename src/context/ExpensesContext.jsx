import React, { createContext, useState, useContext } from "react";
import SEED from "../seed";

const ExpensesContext = createContext();

function ExpensesProvider(props) {

    function nextIdFrom(list) {
    let max = 0;
    for (let i = 0; i < list.length; i++) {
        const n = Number(list[i].id) || 0;
        if (n > max) max = n;
    }
    return max + 1;
    }

    const [expenses, setExpenses] = useState(SEED);     
    const [Id, setNextId] = useState(nextIdFrom(SEED));  

    function addExpense(nuevoGasto) {
        const gastoConId = {
        id: Id,
        title: nuevoGasto.title,
        amount: nuevoGasto.amount,
        category: nuevoGasto.category,
        date: nuevoGasto.date
        };

        const nuevaLista = [...expenses, gastoConId];
        setExpenses(nuevaLista);

        setNextId(Id + 1);
    }

    function removeExpense(id) {
        const nuevaLista = [];
        for (let i = 0; i < expenses.length; i++) {
        if (expenses[i].id !== id) {
            nuevaLista.push(expenses[i]);
        }
        }
        setExpenses(nuevaLista);
    }

    const value = {
        expenses: expenses,
        addExpense: addExpense,
        removeExpense: removeExpense,
    };

    return (
        <ExpensesContext.Provider value={value}>
        {props.children}
        </ExpensesContext.Provider>
    );
}

function useExpenses() {
  return useContext(ExpensesContext);
}

export { ExpensesProvider, useExpenses };
