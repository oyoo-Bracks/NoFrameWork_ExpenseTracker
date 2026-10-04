import { Expense } from "./expense.js";
import { Budget } from "./budget.js";
export const initialExpenseArray = [];
export const initialBudgetArray = [];

const expense1 = new Expense(45, "food","Bought groceries", Temporal.PlainDateTime.from("2023-06-01T08:00:00"));
const expense2 = new Expense(50, "transportation","Gas", Temporal.PlainDateTime.from("2023-06-01T10:00:00"));
const expense3 = new Expense(75, "utilities","Electricity Bill", Temporal.PlainDateTime.from("2023-06-01T03:00:00"));
const expense4 = new Expense(40, "food","Dining Out", Temporal.PlainDateTime.from("2023-06-01T10:00:00"));
const expense5 = new Expense(30, "transportation","Bus Pass", Temporal.PlainDateTime.from("2023-06-01T05:00:00"));


initialExpenseArray.push(expense1, expense2, expense3, expense4, expense5);


const initialBudget1 = new Budget("Food Budget", 1000);
const initialBudget2 = new Budget("Transportation Budget", 5000);
const initialBudget3 = new Budget("Utilities Budget", 10000);

initialBudgetArray.push(initialBudget1, initialBudget2, initialBudget3);
