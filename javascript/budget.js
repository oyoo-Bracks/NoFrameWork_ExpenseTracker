import { inputBudget, inputBudgetName } from "./home.js";
import { dataState } from "./dataState.js";
import {capitalizeFirstLetter} from "./expense.js";
import { showNotification } from "./notification.js";

export class Budget {
    constructor(name, amount) {
        this.name = String(name);
        this.amount = Number(amount);
        this.id = Number(dataState.budgetIdCounter++);
        this.date = Temporal.Now.plainDateTimeISO();
    }
}

export function addBudget() {
    console.log("Add Budget BTN clicked");
    const budgetValue = Number(inputBudget.value.trim());
    if (!Number.isFinite(budgetValue) || budgetValue <= 0) {
        showNotification("Budget amount must be a positive number greater than 0.", "error");
        return;
    }
    const budgetName = capitalizeFirstLetter(inputBudgetName.value.trim()) || "Unnamed Budget";
    dataState.budgetArray.push(new Budget(budgetName, budgetValue));
    dataState.budget += budgetValue;
    inputBudget.value = "";
    inputBudgetName.value = "";
}

export function clearBudget() {
    console.log("Clear Budget BTN clicked");
    dataState.budget = 0;
    dataState.budgetArray = [];
}
