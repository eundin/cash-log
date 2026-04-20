import type { Expenses, GroupedByDate } from "../types/expense";

export function groupExpensesByDate(expenses: Expenses) {
  const groupedByDate: GroupedByDate = {};
  for (const expense of expenses) {
    if (!groupedByDate[expense.date]) {
      groupedByDate[expense.date] = [];
    }
    groupedByDate[expense.date].push(expense);
  }
  return groupedByDate;
}

export function calculateDailyTotals(groupedByDate: GroupedByDate) {
  const groupedDailyTotal: { [key: string]: number } = {};
  for (const date of Object.keys(groupedByDate)) {
    const expenses = groupedByDate[date];
    let totalAmount = 0;

    for (const expense of expenses) {
      totalAmount += expense.amount;
    }
    groupedDailyTotal[date] = totalAmount;
  }
  return groupedDailyTotal;
}
