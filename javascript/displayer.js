import { dataState } from "./dataState.js";
import { expenseList, incomeDisplay} from "./home.js";
import { removeForm } from "./formOperations.js";
import { elementBuilder, expenseListElemItemBuilder } from "./elementBuilder.js";

//==========================Display Functions ==========================
export function updateDisplay() {
    updateIncomeDisplay();
    updateRemainingDisplay();
    updateExpenseListDisplay();
    showDataStateArray();
}

export function updateIncomeDisplay(value = dataState.income) {
    incomeDisplay.textContent = formatCurrency(value);
}

export function updateRemainingDisplay(value = dataState.remaining) {
    const remainingDisplay = document.querySelector('.remaining-display');
    remainingDisplay.textContent = formatCurrency(value);
}

export function updateExpenseListDisplay(expenseArray = dataState.expenseArray) {
    removeForm();
    if (expenseArray.length === 0) {
        const emptyListItem = elementBuilder("span", "empty-list-item", "No Expenses yet");
        expenseList.replaceChildren(emptyListItem);
        return;
    }
    console.log("Displaying List");

    expenseList.replaceChildren();

    //append the created list elements to the expenseList ul element
    for (const expense of expenseArray) {
        expenseList.replaceChildren(expenseListElemItemBuilder(expense));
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

export function showDataStateArray() {
    console.table("dataState.expenseArray: ", dataState.expenseArray);
}