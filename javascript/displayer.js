import { dataState } from "./dataState.js";
import {subContainer, expenseList, incomeDisplay, addEventListenerToButtons} from "./home.js";
import { Expense ,addExpense, deleteExpense, editExpense} from "./expense.js";


export function updateIncomeDisplay(value = dataState.income) {
    incomeDisplay.textContent = formatCurrency(value);
}

export function updateRemainingDisplay(value = dataState.remaining) {
    const remainingDisplay = document.querySelector('.remaining-display');
    remainingDisplay.textContent = formatCurrency(value);
}

export function elementBuilder(tag, className, textContent) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = textContent;
    return element;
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

export function updateDisplay() {
    updateIncomeDisplay();
    updateRemainingDisplay();
    updateExpenseListDisplay();
}

export function buildExpenseForm() {
    const form = elementBuilder('form', 'expense-form', '');
    const expenseCategory = elementBuilder('input', 'expense-category', '');
    expenseCategory.id = "expense-category";
    expenseCategory.placeholder = "Category (Food, Transportation, Utilities)";
    expenseCategory.name = "category";
    expenseCategory.setAttribute("list", "category-datalist");

    const categoryDatalist = elementBuilder('datalist', 'category-datalist', '');
    categoryDatalist.id = "category-datalist";

    const option1 = elementBuilder('option', 'option-category', '');
    const option2 = elementBuilder('option', 'option-category', '');
    const option3 = elementBuilder('option', 'option-category', '');

    option1.value = "Food";
    option2.value = "Transportation";
    option3.value = "Utilities";

    categoryDatalist.append(option1, option2, option3);

    console.table("expenseCategory: ", expenseCategory);

    const expenseDescriptionInput = elementBuilder('input', 'expense-description-input', '');
    expenseDescriptionInput.placeholder = "Expense Description";
    expenseDescriptionInput.name = "description";

    const expenseAmountInput = elementBuilder('input', 'expense-amount-input', '');
    expenseAmountInput.placeholder = "Expense Amount";
    expenseAmountInput.name = "amount";
    expenseAmountInput.type = "number";
    expenseAmountInput.min = "0";
    expenseAmountInput.step = "1.0";

    const expenseDateInput = elementBuilder('input', 'expense-date-input', '');
    expenseDateInput.placeholder = "Will default to today if left blank";
    expenseDateInput.type = "date";
    expenseDateInput.name = "date";
    const cancelButton = elementBuilder('button', 'cancel-expense-input', 'cancel');
    cancelButton.type = "button";
    cancelButton.addEventListener("click", cancelExpenseInput);

    const submitButton = elementBuilder('button', 'expense-submit-button', 'Save');
    submitButton.type = "submit";
    form.append(expenseAmountInput, expenseCategory, categoryDatalist, expenseDescriptionInput, expenseDateInput, submitButton, cancelButton);
    
    return form;
}

export function showExpenseForm() {
    const form = buildExpenseForm();
    subContainer.replaceChildren(form);
    form.elements.amount.focus();
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        console.log("formClicked");
        getFormData(form);
        subContainer.replaceChildren(expenseList);
        removeForm();
        updateDisplay();
    });

}

function getFormData(form) {
    const category = form.elements.category.value.trim()? form.elements.category.value.trim() : "Miscellaneous";
    const description = form.elements.description.value.trim()? form.elements.description.value.trim() : "No description provided";
    const amount = form.elements.amount.value.trim();
    const dateInput = form.elements.date.value.trim();
    const date = dateInput ? Temporal.PlainDateTime.from(dateInput) : Temporal.Now.plainDateTimeISO();
    const newExpense = new Expense(amount, category, description, date);
    addExpense(newExpense);
    console.table("New Expense: ", newExpense);
    form.reset();
}



function expenseListElemItemBuilder(expense) {
    const listElem = elementBuilder("li", "list-item", "");
    listElem.id = expense.id;
    const listContainer = elementBuilder("div", "list-container", "");
    const categoryElem = elementBuilder("span", "list-item-category", expense.category);
    const descriptionElem = elementBuilder("span", "list-item-description", expense.description);
    const amountElem = elementBuilder("span", "list-item-amount", formatCurrency(expense.amount));
    const dateElem = elementBuilder("span", "list-item-date", expense.date.toLocaleString(dataState.locale, { dateStyle: 'short', timeStyle: 'short' }));
    const editButton = elementBuilder("button", "list-item-edit-button", "Edit");
    const deleteButton = elementBuilder("button", "list-item-delete-button", "Delete");

    addEventListenerToButtons(deleteButton, "click", deleteExpense, expense.id);
    addEventListenerToButtons(editButton, "click", editExpense, expense.id);
    
    listContainer.replaceChildren(amountElem, categoryElem, descriptionElem, dateElem, editButton, deleteButton);
    listElem.append(listContainer);
     //addEventListenerToButtons(editButton, "click", editExpense);
   
    console.table("listElem: ", listElem);
    return listElem;
}

export function formatCurrency(amount) {
    const amountNum = Number(amount);
    return amountNum.toLocaleString(dataState.locale, { style: 'currency', currency: dataState.currency });
}

function cancelExpenseInput() {
    console.log("cancel clicked");
    updateDisplay();
}

function removeForm() {
    subContainer.replaceChildren(expenseList);
    
}