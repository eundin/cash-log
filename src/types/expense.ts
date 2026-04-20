import type { Category } from "./category";

export type Expenses = Expense[];

export type Expense = {
  id: number;
  date: string;
  title: string;
  amount: number;
  category: Category;
};

export type GroupedByDate = {
  [key: string]: Expense[];
};
