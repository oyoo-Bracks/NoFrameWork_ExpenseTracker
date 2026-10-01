import { dataState } from "./dataState.js";
import { displayExpenseList, updateRemainingDisplay } from "./displayer.js";


export class Expense {
    constructor(name, description, amount, date = Temporal.Now.plainDateTimeISO()) {
        this.name = name;
        this.description = description;
        this.amount = amount;
        this.date = date;
    }

}

export function addExpense(expenseObject) {
    dataState.expenseArray.push(expenseObject);
    dataState.remaining -= expenseObject.amount;
    updateRemainingDisplay(dataState.remaining);

}

export function clearExpenses() {
    console.log("Clear Expenses BTN clicked");
    dataState.expenseArray = [];
    displayExpenseList();

}