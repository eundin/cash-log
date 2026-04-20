import { expenses } from "../mock/expenses";
import {
  calculateDailyTotals,
  groupExpensesByDate,
} from "../utils/groupedByDate";

export default function ExpensesList() {
  const expensesByDate = groupExpensesByDate(expenses);
  console.log("날짜별로 그룹화한 배열", expensesByDate);

  const dailyTotals = calculateDailyTotals(expensesByDate);
  console.log("날짜별 총 소비 금액", dailyTotals);

  return (
    <div>
      {Object.entries(expensesByDate).map(([date, expenses]) => (
        <div key={date} className="border border-red-500">
          <div>
            <h1>{date}</h1>
            <h1>{dailyTotals[date]}</h1>
          </div>

          {expenses.map((expense) => (
            <div key={expense.id}>
              <div>{expense.id}</div>
              <div>{expense.title}</div>
              <div>{expense.date}</div>
              <div>{expense.amount}</div>
              <div>{expense.category}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
