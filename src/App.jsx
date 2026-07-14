import { useState } from 'react'
import Header from './components/Header.jsx'
import ExpenseForm from './components/ExpenseForm.jsx'
import ExpenseList from './components/ExpenseList.jsx'
import './App.css'

// Starter data so the list has something to render on first load.
const initialExpenses = [
  { id: 1, title: 'Groceries', amount: 2500, category: 'Food', date: '7/10/2026' },
  { id: 2, title: 'Bus Fare', amount: 150, category: 'Transport', date: '7/11/2026' },
  { id: 3, title: 'Electricity Bill', amount: 4200, category: 'Bills', date: '7/12/2026' },
]

function App() {
  // Lifting state up: expenses live in the parent (App) so both the
  // form (writer) and the list (reader) can share the same data.
  const [expenses, setExpenses] = useState(initialExpenses)

  function handleAddExpense(newExpense) {
    setExpenses((prev) => [{ id: Date.now(), ...newExpense }, ...prev])
  }

  const total = expenses.reduce((sum, e) => sum + e.amount, 0)

  return (
    <div className="app">
      <Header title="Expense Tracker" subtitle="Week 2 · Tuesday — component structure & data flow" />

      <main className="app__main">
        <section className="app__panel">
          <h2 className="app__panel-title">Add an expense</h2>
          <ExpenseForm onAddExpense={handleAddExpense} />
        </section>

        <section className="app__panel">
          <div className="app__panel-header">
            <h2 className="app__panel-title">Your expenses</h2>
            <span className="app__total">Total: Rs {total.toFixed(2)}</span>
          </div>
          <ExpenseList expenses={expenses} />
        </section>
      </main>
    </div>
  )
}

export default App
