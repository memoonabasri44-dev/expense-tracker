import ExpenseItem from './ExpenseItem.jsx'

function ExpenseList({ expenses }) {
  if (expenses.length === 0) {
    return <p className="expense-list__empty">No expenses yet. Add your first one above.</p>
  }

  return (
    <ul className="expense-list">
      {expenses.map((expense) => (
        <ExpenseItem key={expense.id} expense={expense} />
      ))}
    </ul>
  )
}

export default ExpenseList
