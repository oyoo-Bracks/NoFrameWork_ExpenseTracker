import { dataState } from "./dataState.js";
import { expenseList, budgetDisplay, budgetList} from "./home.js";
import { removeForm } from "./formOperations.js";
import {
    elementBuilder,
    budgetListElemItemBuilder,
    expenseListElemItemBuilder,
    buildFilterOptions,
    buildSortOrderOptions
} from "./elementBuilder.js";
import { sortExpenses, filterExpenses } from "./sorting-filtering.js";

//==========================Display Functions ==========================
export function updateDisplay() {
    buildSortOrderOptions();
    buildFilterOptions();
    updateBudgetDisplay();
    updateBudgetListDisplay();
    updateRemainingDisplay();
    updateExpenseListDisplay();
    showDataStateObject();
}

export function updateBudgetDisplay(value = dataState.budget) {
    budgetDisplay.textContent = formatCurrency(value);
}

export function updateBudgetListDisplay() {
    if (dataState.budgetArray.length === 0) {
        const emptyListItem = elementBuilder("span", "empty-budget-list-item", "No budgets yet");
        budgetList.replaceChildren(emptyListItem);
        return;
    }

    budgetList.replaceChildren(
        ...dataState.budgetArray.map(budget => budgetListElemItemBuilder(budget))
    );
}

export function updateRemainingDisplay(value = dataState.remaining) {
    const remainingDisplay = document.querySelector('.remaining-display');
    remainingDisplay.textContent = formatCurrency(value);
}

export function updateExpenseListDisplay() {
    removeForm();
    dataState.listToDisplay = dataState.expenseArray;
    sortExpenses();
    filterExpenses();
    if (dataState.listToDisplay.length === 0) {
        const emptyListItem = elementBuilder("span", "empty-list-item", "No Expenses yet");
        expenseList.replaceChildren(emptyListItem);
        return;
    }
    console.log("Displaying List");

    expenseList.replaceChildren();

    //append the created list elements to the expenseList ul element
    for (const expense of dataState.listToDisplay) {
        expenseList.append(expenseListElemItemBuilder(expense));
    }
}

export function formatCurrency(amount) {
    const amountNum = Number(amount);
    return amountNum.toLocaleString(dataState.locale, { style: 'currency', currency: dataState.currency });
}

export function cancelExpenseInput() {
    console.log("cancel clicked");
    removeForm();
}

export function showDataStateObject() {
    console.table("dataState: ", dataState);
}
