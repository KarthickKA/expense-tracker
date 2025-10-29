import React from "react";
import ExpenseList from "./components/ExpenseList";

const App = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center" }}>💰 Expense Tracker</h1>
      <ExpenseList />
    </div>
  );
};

export default App;
