import React, { useState } from "react";
import ExpenseList from "./components/ExpenseList";
import ExpenseForm from "./components/ExpenseForm";

const App = () => {
  const [refresh, setRefresh] = useState(false);

  const handleRefresh = () => setRefresh(!refresh);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>💰 Expense Tracker</h1>
      <ExpenseForm onAdd={handleRefresh} />
      <ExpenseList key={refresh} />
    </div>
  );
};

export default App;
