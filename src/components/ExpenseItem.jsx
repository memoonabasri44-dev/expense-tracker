function ExpenseItem({ expense }) {
  const { title, amount, category, date } = expense

  return (
    <li className="expense-item">
      <div className="expense-item__category" data-category={category}>
        {category.charAt(0)}
      </div>
      <div className="expense-item__details">
        <p className="expense-item__title">{title}</p>
        <p className="expense-item__meta">
          {category} • {date}
        </p>
      </div>
      <p className="expense-item__amount">Rs {amount.toFixed(2)}</p>
    </li>
  )
}

export default ExpenseItem
