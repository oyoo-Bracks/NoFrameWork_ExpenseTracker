import { dataState } from "./dataState.js";
import { expenseList, incomeDisplay} from "./home.js";
import { removeForm } from "./formOperations.js";
import {
    elementBuilder,
    expenseListElemItemBuilder,
    buildFilterOptions,
    buildSortOrderOptions
} from "./elementBuilder.js";
import { sortExpenses, filterExpenses } from "./sorting-filtering.js";

//==========================Display Functions ==========================
export function updateDisplay() {
    buildSortOrderOptions();
    buildFilterOptions();
    updateIncomeDisplay();
    updateRemainingDisplay();
    updateExpenseListDisplay();
    showDataStateObject();
}

export function updateIncomeDisplay(value = dataState.income) {
    incomeDisplay.textContent = formatCurrency(value);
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
