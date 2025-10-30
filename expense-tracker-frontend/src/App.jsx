import React, {useState} from "react";
import ExpenseList from "./components/ExpenseList";
import ExpenseForm from "./components/ExpenseForm";

const App = () => {
    const [activeTab,setActiveTab] = useState("list");

  return (
      <div class="app-container">
          <nav class="navbar">
        <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
          <h1 style={{ textAlign: "center" }}>💰 Expense Tracker</h1>
          <ExpenseList />
        </div>
        </nav>
      </div>
  );
};

export default App;
