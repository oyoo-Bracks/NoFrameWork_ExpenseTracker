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

export function addBudget(editingBudget = null) {
    const budgetValue = Number(inputBudget.value.trim());
    if (!Number.isFinite(budgetValue) || budgetValue <= 0) {
        showNotification("Budget amount must be a positive number greater than 0.", "error");
        return false;
    }
    const budgetName = capitalizeFirstLetter(inputBudgetName.value.trim()) || "Unnamed Budget";
    
    if (editingBudget !== null) {
        const budgetIndex = dataState.budgetArray.findIndex(
            budget => budget.id === editingBudget.id
        );
        if (budgetIndex !== -1) {
            const previousAmount = Number(dataState.budgetArray[budgetIndex].amount);
            dataState.budgetArray[budgetIndex].name = budgetName;
            dataState.budgetArray[budgetIndex].amount = budgetValue;
            dataState.budget += budgetValue - previousAmount;
        }
    } else {
        dataState.budgetArray.push(new Budget(budgetName, budgetValue));
        dataState.budget += budgetValue;
    }

    inputBudget.value = "";
    inputBudgetName.value = "";
    return true;
}

export function clearBudget() {
    dataState.budget = 0;
    dataState.budgetArray = [];
}

export function deleteBudget(budgetId) {
    const budgetToDelete = dataState.budgetArray.find(budget => budget.id === budgetId);
    if (!budgetToDelete) {
        return;
    }

    dataState.budgetArray = dataState.budgetArray.filter(budget => budget.id !== budgetId);
    dataState.budget -= Number(budgetToDelete.amount);
}

export function editBudget(budgetId) {
    return dataState.budgetArray.find(budget => budget.id === budgetId) ?? null;
}
