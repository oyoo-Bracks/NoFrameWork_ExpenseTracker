import { dataState } from "./dataState.js";
import {subContainer, expenseList, incomeDisplay, addEventListenerToButtons} from "./home.js";
import { deleteExpense, editExpense} from "./expense.js";
import { removeForm } from "./formOperations.js";

//==========================Display Functions ==========================
export function updateIncomeDisplay(value = dataState.income) {
    incomeDisplay.textContent = formatCurrency(value);
}

export function updateRemainingDisplay(value = dataState.remaining) {
    const remainingDisplay = document.querySelector('.remaining-display');
    remainingDisplay.textContent = formatCurrency(value);
}

export function updateDisplay() {
    updateIncomeDisplay();
    updateRemainingDisplay();
    updateExpenseListDisplay();
    showDataStateArray();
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

    for(let expense of dataState.expenseArray) {
        expenseList.append(expenseListElemItemBuilder(expense));
    }
}

//==========================Builder Functions ========================== 

export function elementBuilder(tag, className, textContent) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = textContent;
    return element;
}

function expenseListElemItemBuilder(expenseObject) {
    const listElem = elementBuilder("li", "list-item", "");
    listElem.id = expenseObject.id;
    const listContainer = elementBuilder("div", "list-container", "");
    const categoryElem = elementBuilder("span", "list-item-category", expenseObject.category);
    const descriptionElem = elementBuilder("span", "list-item-description", expenseObject.description);
    const amountElem = elementBuilder("span", "list-item-amount", formatCurrency(expenseObject.amount));
    const dateElem = elementBuilder("span", "list-item-date", expenseObject.date.toLocaleString(dataState.locale, { dateStyle: 'short', timeStyle: 'short' }));
    const editButton = elementBuilder("button", "list-item-edit-button", "Edit");
    const deleteButton = elementBuilder("button", "list-item-delete-button", "Delete");

    addEventListenerToButtons(deleteButton, "click", deleteExpense, expenseObject.id);
    addEventListenerToButtons(editButton, "click", editExpense, expenseObject.id);

    listContainer.replaceChildren(amountElem, categoryElem, descriptionElem, dateElem, editButton, deleteButton);
    listElem.append(listContainer);

    return listElem;
}

export function formatCurrency(amount) {
    const amountNum = Number(amount);
    return amountNum.toLocaleString(dataState.locale, { style: 'currency', currency: dataState.currency });
}

export function cancelExpenseInput() {
    console.log("cancel clicked");
    updateDisplay();
}


export function showDataStateArray() {
    console.table("dataState.expenseArray: ", dataState.expenseArray);
}