import React, { useState, useEffect } from "react";
import axios from "axios";

const ExpenseForm = ({ fetchExpenses, editingExpense, setEditingExpense }) => {
  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "",
    date:""
  });

  // 🟢 When an expense is selected for editing, load its data
  useEffect(() => {
    if (editingExpense) {
      setExpense({
        title: editingExpense.title,
        amount: editingExpense.amount,
        category: editingExpense.category,
        date:editingExpense.date
      });
    } else {
      setExpense({ title: "", amount: "", category: "" ,date:""});
    }
  }, [editingExpense]);

  const handleChange = (e) => {
    setExpense({ ...expense, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingExpense) {
        // 🟣 Update existing expense
        await axios.put(
          `http://localhost:8080/api/expenses/${editingExpense.id}`,
          expense
        );
        setEditingExpense(null);
      } else {
        // 🟢 Create new expense
        await axios.post("http://localhost:8080/api/expenses", expense);
      }

      fetchExpenses();
      setExpense({ title: "", amount: "", category: "",date:"" });
    } catch (error) {
      console.error("Error saving expense:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{editingExpense ? "Edit Expense" : "Add Expense"}</h3>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={expense.title}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={expense.amount}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="category"
        placeholder="Category"
        value={expense.category}
        onChange={handleChange}
        required
      />
      <input
        type="date"
        name="date"
        placeholder="Date"
        value={expense.date}
        onChange={handleChange}
        required
      />
      <button type="submit">
        {editingExpense ? "Update Expense" : "Add Expense"}
      </button>
      {editingExpense && (
        <button
          type="button"
          onClick={() => setEditingExpense(null)}
          style={{ marginLeft: "10px" }}
        >
          Cancel
        </button>
      )}
    </form>
  );
};

export default ExpenseForm;
