import { dataState } from "./dataState.js";
import {updateDisplay} from "./displayer.js";
import { openExpenseDialog } from "./formOperations.js";
import { showNotification } from "./notification.js";
export class Expense {
    constructor(amount, category , description , date = Temporal.Now.plainDateTimeISO(), id = Number(dataState.expenseIdCounter++)) {
        this.category = capitalizeFirstLetter(String(category));
        this.description = capitalizeFirstLetter(String(description));
        this.amount = Number(amount);
        this.id = id;
        this.date = Temporal.PlainDateTime.from(date);
    }
}

export function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

export function addExpense() {
    if (dataState.budget <= 0) {
        // gonna use a proper notification system later, but for now, just an alert will do
        showNotification("Please set a budget before adding expenses.", "error");
        return;
    }
    openExpenseDialog();
}

export function addExpenseData(expenseObject) {
     if (expenseObject.amount <= 0) {
        // gonna use a proper notification system later, but for now, just an alert will do
        return;
    }
    dataState.expenseArray.push(expenseObject);
}

export function clearExpenses() {
    console.log("Clear Expenses BTN clicked");
    dataState.expenseArray = [];
}

export function deleteExpense(expenseId) {
    console.log("Delete Expense BTN clicked on index: ", expenseId);
    const expenseToDelete = dataState.expenseArray.find(expense => expense.id === expenseId);
    if (expenseToDelete) {
        dataState.expenseArray = dataState.expenseArray.filter(expense => expense.id !== expenseId);
        updateDisplay();
    }
}

export function editExpense(expenseId) {
    console.log("editExpense called for expenseId: ", expenseId);
    const expenseToEdit = dataState.expenseArray.find(expense => expense.id === expenseId);
    console.table("expenseToEdit: ", expenseToEdit);
    openExpenseDialog(expenseToEdit);
}

export function updateExpenseData(expenseId, updatedExpense) {
    console.log("updateExpenseData called for expenseId: ", expenseId);
    console.log("updatedExpense: ", updatedExpense);
    const expenseIndex = dataState.expenseArray.findIndex(expense => expense.id === expenseId);
    if (expenseIndex !== -1) {
        dataState.expenseArray[expenseIndex] = updatedExpense;
        updateDisplay();
    }
}
