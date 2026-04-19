import { Route, Routes } from "react-router-dom";
import AddExpensePage from "../pages/add-expense-page";
import EditExpensePage from "../pages/edit-expense-page";
import ExpenseDetailPage from "../pages/expense-detail-page";
import ExpensesPage from "../pages/expenses-page";
import HomePage from "../pages/index-page";
import NotFoundPage from "../pages/not-found-page";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/expenses" element={<ExpensesPage />} />
      <Route path="/expenses/new" element={<AddExpensePage />} />
      <Route path="/expenses/:id/edit" element={<EditExpensePage />} />
      <Route path="/expenses/:id" element={<ExpenseDetailPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
