# Expense Tracker — Week 2 (Tuesday)

A React expense tracker built for **Week 2 – Functional Components & Data Flow**.
This part of the project focuses on:

- Parent → Child communication (`App` passes data down via props)
- Child → Parent communication (`ExpenseForm` sends new expenses back up)
- Component composition (`Header`, `ExpenseForm`, `ExpenseList`, `ExpenseItem`)
- Lifting state up (expense data lives in `App`, not in the individual pieces)
- Rendering dynamic lists with proper `key` props

## Project structure

```
expense-tracker/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx            # holds state, composes everything together
│   ├── App.css
│   ├── index.css
│   └── components/
│       ├── Header.jsx
│       ├── ExpenseForm.jsx
│       ├── ExpenseList.jsx
│       └── ExpenseItem.jsx
```

## How data flows

1. `App` owns the `expenses` array in state (`useState`).
2. `App` passes `expenses` **down** to `ExpenseList` as a prop.
3. `ExpenseList` maps over the array and renders one `ExpenseItem` per
   expense, each with a unique `key`.
4. `App` passes a `handleAddExpense` function **down** to `ExpenseForm` as
   the `onAddExpense` prop.
5. When the form is submitted, `ExpenseForm` calls `onAddExpense(...)`,
   sending the new expense data back **up** to `App`, which updates state.
6. React re-renders `ExpenseList` automatically with the new data.

This is the classic "lifting state up" pattern: two sibling components
(`ExpenseForm` and `ExpenseList`) share data through their common parent.

> Later weeks add Local Storage persistence, delete functionality, category
> filters, and total calculations on top of this same structure.

## Running it locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## Pushing this project to GitHub

1. Create a new empty repository on GitHub (no README/license, since this
   folder already has one).
2. In this project folder, run:

```bash
git add .
git commit -m "Week 2 Tuesday: component structure and data flow"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

3. Refresh your GitHub repo page — the code and this README will be there.

For future days, keep committing as you go:

```bash
git add .
git commit -m "Week 2 Wednesday: forms and state management"
git push
```

## Learning notes

- **Props** are read-only; a child never mutates a prop directly, it calls
  a function passed down from the parent instead.
- **Keys** on list items let React tell items apart between renders, so it
  can update, reorder, or remove exactly the right DOM node instead of
  re-rendering the whole list.
