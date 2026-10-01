import { dataState } from "./dataState.js";
import {subContainer, expenseList, incomeDisplay} from "./home.js";
import { Expense ,addExpense} from "./expense.js";


export function updateIncomeDisplay(value) {
    incomeDisplay.textContent = value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

export function updateRemainingDisplay(value) {
    const remainingDisplay = document.querySelector('.remaining-display');
    remainingDisplay.textContent = value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

export function elementBuilder(tag, className, textContent) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = textContent;
    return element;
}

export function buildExpenseForm() {
    const form = elementBuilder('form', 'expense-form', '');
    const expenseNameInput = elementBuilder('input', 'expense-name-input', '');
    expenseNameInput.placeholder = "Expense Name";

    const expenseDescriptionInput = elementBuilder('input', 'expense-description-input', '');
    expenseDescriptionInput.placeholder = "Expense Description";

    const expenseAmountInput = elementBuilder('input', 'expense-amount-input', '');
    expenseAmountInput.placeholder = "Expense Amount";
    expenseAmountInput.type = "number";
    expenseAmountInput.min = "0";
    expenseAmountInput.step = "1.0";

    const expenseDateInput = elementBuilder('input', 'expense-date-input', '');
    expenseDateInput.placeholder = "Will default to today if left blank";
    expenseDateInput.type = "date";

    const submitButton = elementBuilder('button', 'expense-submit-button', 'Save');
    submitButton.type = "submit";
    form.append(expenseAmountInput, expenseNameInput, expenseDescriptionInput, expenseDateInput, submitButton);
    return form;
}

export function showExpenseForm() {
    const form = buildExpenseForm();
    subContainer.replaceChildren(form);
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = form.querySelector('.expense-name-input').value.trim();
        const description = form.querySelector('.expense-description-input').value.trim();
        const amount = Number(form.querySelector('.expense-amount-input').value.trim());
        const dateInput = form.querySelector('.expense-date-input').value.trim();
        const date = dateInput ? new Date(dateInput) : new Date();
        const newExpense = new Expense(name, description, amount, date);
        addExpense(newExpense);
        form.reset();
        subContainer.replaceChildren(expenseList);
        displayExpenseList();
    });

}

export function displayExpenseList(expenseArray = dataState.expenseArray) {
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

function expenseListElemItemBuilder(expense) {
    const listElem = elementBuilder("li", "list-item", "");
    const listContainer = elementBuilder("div", "list-container", "");
    const nameElem = elementBuilder("span", "list-item-name", expense.name);
    const descriptionElem = elementBuilder("span", "list-item-description", expense.description);
    const amountElem = elementBuilder("span", "list-item-amount", expense.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' }));
    


    listElem.append(listContainer);
    return listElem;

}

function toCurrencyFormat(amount) {
    return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}
