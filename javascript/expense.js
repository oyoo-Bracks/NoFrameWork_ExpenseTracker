import { dataState } from "./dataState.js";
import {updateDisplay} from "./displayer.js";


export class Expense {
    constructor(amount, category , description , date = Temporal.Now.plainDateTimeISO()) {
        this.category = category;
        this.description = description;
        this.amount = Number(amount);
        this.id = dataState.expenseArray.length + 1;
        this.date = Temporal.PlainDateTime.from(date);
    }
}

export function addExpense(expenseObject) {
    if (expenseObject.amount <= 0) {
        // gonna use a proper notification system later, but for now, just an alert will do
        alert("Expense amount must be greater than 0");
        return;
    }
    dataState.expenseArray.push(expenseObject);
    dataState.remaining -= expenseObject.amount;
}

export function clearExpenses() {
    console.log("Clear Expenses BTN clicked");
    dataState.expenseArray = [];
    dataState.remaining = dataState.income;
    updateDisplay();

}

export function deleteExpense(expenseId) {
    console.log("Delete Expense BTN clicked on index: ", expenseId);
    const expenseToDelete = dataState.expenseArray.find(expense => expense.id === expenseId);
    if (expenseToDelete) {
        dataState.expenseArray = dataState.expenseArray.filter(expense => expense.id !== expenseId);
        dataState.remaining += expenseToDelete.amount;
        updateDisplay();
    }
}

export function editExpense(expenseId) {
    console.log("Edit Expense BTN clicked on index: ", expenseId); 


}
