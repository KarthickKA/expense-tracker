import React, { useState } from "react";
import axios from "axios";

const ExpenseForm = ({ onAdd }) => {
    const [expense,setExpense] = useState({
        title:"",
        amount:"",
        category:"",
        date:"",
        });
    const handleChange = (e) => {
        setExpense({ ...expense, [e.target.name]: e.target.value });
        };
    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post("http://localhost:8080/api/expenses",expense);
        onAdd();
        setExpense({ title:"", amount:"", category:"", date:""});
        };
    return (
        <form onSubmit={handleSubmit}>
            <input name="title" placeholder="Title" onChange={handleChange} value={expense.title} required />
            <input name="amount" placeholder="Amount" type="number" onChange={handleChange} value={expense.amount} required />
            <input name="category" placeholder="Category" onChange={handleChange} value={expense.category} required />
            <input name="date" type="date" onChange={handleChange} value={expense.date} required />
            <button type="Submit">Add Expense</button>
        </form>
        );
    };
export default ExpenseForm;