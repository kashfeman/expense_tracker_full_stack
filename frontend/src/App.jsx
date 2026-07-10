import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import HomePage from "./components/dashboard.jsx/homepage";
import Login from "./components/login";
import Signup from "./components/signup";
import InputExpense from "./components/addExpense.jsx/inputexpense";
import Report from "./components/reports.jsx/report";
import AllExpenses from "./components/expenseList.jsx/allexpenses";
import MonthlyBudget from "./components/monthlybudget.jsx/monthlybudget";
import ProtectedRoute from "./components/ProtectedRoute";
import { API_BASE_URL } from "./config";

function App() {

  const [expenses, setExpenses] = useState([]);
  const [budgets, setBudgets] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const [expensesRes, budgetsRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/expenses`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${API_BASE_URL}/api/budgets`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (expensesRes.ok) {
          setExpenses(await expensesRes.json());
        }

        if (budgetsRes.ok) {
          setBudgets(await budgetsRes.json());
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    fetchData();
  }, []);

  return (
    <Routes>

      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/homepage"
        element={
          <ProtectedRoute>
            <HomePage
              expenses={expenses}
              setExpenses={setExpenses}
              budgets={budgets}
            />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-expense"
        element={
          <ProtectedRoute>
            <InputExpense
              expenses={expenses}
              setExpenses={setExpenses}
              budgets={budgets}
              setBudgets={setBudgets}
            />
          </ProtectedRoute>
        }
      />

      <Route
        path="/budget"
        element={
          <ProtectedRoute>
            <MonthlyBudget
              budgets={budgets}
              setBudgets={setBudgets}
            />
          </ProtectedRoute>
        }
      />

      <Route
        path="/report"
        element={
          <ProtectedRoute>
            <Report expenses={expenses} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/all-expenses"
        element={
          <ProtectedRoute>
            <AllExpenses
              expenses={expenses}
              setExpenses={setExpenses}
            />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;