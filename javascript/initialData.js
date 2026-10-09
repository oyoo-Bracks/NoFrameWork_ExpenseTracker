import { Expense } from "./expense.js";
import { Budget } from "./budget.js";
export const initialExpenseArray = [];
export const initialBudgetArray = [];

const expense1 = new Expense(45, "food", "Bought groceries", Temporal.PlainDateTime.from("2023-01-01T08:00:00"));
const expense2 = new Expense(50, "transportation", "Gas", Temporal.PlainDateTime.from("2023-05-01T10:00:00"));
const expense3 = new Expense(75, "utilities", "Electricity Bill", Temporal.PlainDateTime.from("2023-06-01T03:00:00"));
const expense4 = new Expense(40, "food", "Dining Out", Temporal.PlainDateTime.from("2023-03-01T10:00:00"));
const expense5 = new Expense(30, "school", "Bus Pass", Temporal.PlainDateTime.from("2023-09-01T05:00:00"));
const expense6 = new Expense(120, "food", "Weekly groceries", Temporal.PlainDateTime.from("2023-09-03T17:30:00"));
const expense7 = new Expense(25, "transportation", "Jeepney fare", Temporal.PlainDateTime.from("2023-09-05T07:45:00"));
const expense8 = new Expense(65, "utilities", "Water bill", Temporal.PlainDateTime.from("2023-09-08T09:15:00"));
const expense9 = new Expense(180, "food", "Lunch with friends", Temporal.PlainDateTime.from("2023-09-10T12:30:00"));
const expense10 = new Expense(90, "school", "School supplies", Temporal.PlainDateTime.from("2023-09-12T14:00:00"));
const expense11 = new Expense(45, "transportation", "Train fare", Temporal.PlainDateTime.from("2023-09-15T08:10:00"));
const expense12 = new Expense(150, "medical", "Medicine", Temporal.PlainDateTime.from("2023-09-18T18:20:00"));
const expense13 = new Expense(75, "food", "Coffee and snacks", Temporal.PlainDateTime.from("2023-09-20T10:45:00"));
const expense14 = new Expense(300, "entertainment", "Movie tickets", Temporal.PlainDateTime.from("2023-09-22T19:00:00"));
const expense15 = new Expense(55, "transportation", "Taxi fare", Temporal.PlainDateTime.from("2023-09-24T16:40:00"));
const expense16 = new Expense(210, "food", "Family dinner", Temporal.PlainDateTime.from("2023-09-26T20:15:00"));
const expense17 = new Expense(35, "utilities", "Mobile load", Temporal.PlainDateTime.from("2023-09-28T11:00:00"));
const expense18 = new Expense(500, "school", "Course materials", Temporal.PlainDateTime.from("2023-09-30T13:25:00"));
const expense19 = new Expense(85, "food", "Breakfast", Temporal.PlainDateTime.from("2023-10-02T08:30:00"));
const expense20 = new Expense(110, "transportation", "Fuel", Temporal.PlainDateTime.from("2023-10-04T09:50:00"));

initialExpenseArray.push(
    expense1, expense2, expense3, expense4, expense5,
    expense6, expense7, expense8, expense9, expense10,
    expense11, expense12, expense13, expense14, expense15,
    expense16, expense17, expense18, expense19, expense20
);

const initialBudget1 = new Budget("Food Budget", 1000);
const initialBudget2 = new Budget("Transportation Budget", 5000);
const initialBudget3 = new Budget("Others Budget", 10000);
const initialBudget4 = new Budget("School Budget", 10000);
const initialBudget5 = new Budget("Utilities Budget", 10000);
const initialBudget6 = new Budget("Medical Budget", 10000);
const initialBudget7 = new Budget("Trip Budget", 10000);
const initialBudget8 = new Budget("Jupiter Budget", 10000);
const initialBudget9 = new Budget("Maintenance Budget", 10000);
const initialBudget10 = new Budget("Entertainment Budget", 10000);

initialBudgetArray.push(initialBudget1, initialBudget2, initialBudget3, initialBudget4,
    initialBudget5, initialBudget6, initialBudget7, initialBudget8, initialBudget9, initialBudget10);
