import { useState } from 'react'

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')

  function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim() || !amount) return

    onAddExpense({
      title: title.trim(),
      amount: parseFloat(amount),
      category,
      date: new Date().toLocaleDateString(),
    })

    setTitle('')
    setAmount('')
    setCategory('Food')
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <div className="expense-form__row">
        <label className="expense-form__field">
          <span>Title</span>
          <input
            type="text"
            placeholder="e.g. Groceries"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label className="expense-form__field expense-form__field--small">
          <span>Amount</span>
          <input
            type="number"
            placeholder="0.00"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>

        <label className="expense-form__field expense-form__field--small">
          <span>Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Food</option>
            <option>Transport</option>
            <option>Bills</option>
            <option>Shopping</option>
            <option>Other</option>
          </select>
        </label>
      </div>

      <button type="submit" className="expense-form__submit">
        Add Expense
      </button>
    </form>
  )
}

export default ExpenseForm
