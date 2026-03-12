// App.jsx

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import './App.css'; // CSS file ko yahan import karna zaroori hai

function App() {
  // 1. Yahan saara logic aayega (useState, useEffect, functions)
  const [expenses, setExpenses] = useState([]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const inputRef = useRef(null);

  const handleAddExpense = useCallback((e) => {
    e.preventDefault();
    if (!description || !amount) return;
    setExpenses(prev => [...prev, { id: Date.now(), description, amount: parseFloat(amount) }]);
    setDescription('');
    setAmount('');
    inputRef.current.focus();
  }, [description, amount]);

  const total = useMemo(() => {
    return expenses.reduce((sum, item) => sum + item.amount, 0);
  }, [expenses]);

  // 2. Yahan wo "return" wala part aayega jo maine sahi karke diya tha
  return (
    <div className="container">
      <div className="summary-card">
        <h2>Total Balance</h2>
        <span className="total-amount">${total.toFixed(2)}</span>
      </div>

      <form className="expense-form" onSubmit={handleAddExpense}>
        <input
          ref={inputRef}
          type="text"
          placeholder="What did you buy?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add Transaction</button>
      </form>

      <ul className="expense-list">
        {expenses.map((expense) => (
          <li key={expense.id} className="expense-item">
            <span className="expense-desc">{expense.description}</span>
            <span className="expense-amt">-${expense.amount.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;