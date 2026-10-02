import { dataState } from "./dataState.js";
import {updateDisplay, updateRemainingDisplay } from "./displayer.js";


export class Expense {
    constructor(amount, category , description , date = Temporal.Now.plainDateTimeISO()) {
        this.category = category;
        this.description = description;
        this.amount = Number(amount);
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