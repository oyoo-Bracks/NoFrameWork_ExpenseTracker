import { addBudget, clearBudget } from "./budget.js";
import { updateDisplay, cancelExpenseInput } from "./displayer.js";
import { clearExpenses, addExpense, deleteExpense, editExpense } from "./expense.js";
import {dataState} from "./dataState.js";
import { getFormData, removeForm } from "./formOperations.js";
import { initialExpenseArray, initialBudgetArray } from "./initialData.js";

// =========================DOM Elements ==========================
export const buttonAddBudget = document.querySelector('.button-add-budget');
export const buttonAddExpense = document.querySelector('.button-add-expenses');
export const buttonClearExpenses = document.querySelector('.button-clear-expenses');
export const buttonClearBudget = document.querySelector('.button-clear-budget');
export const buttonDeleteExpense = document.querySelectorAll('.list-item-delete-button');
export const selectSortMethodButton = document.querySelector('.sort-select');
export const selectSortOrderButton = document.querySelector('.order-select');
export const selectFilterButton = document.querySelector('.filter-select');

//========================Budget Dialog ==========================
export const dialogAddBudget = document.querySelector('.budget-dialog');
export const buttonSaveBudget = document.querySelector('.save-budget-button');
export const buttonCancelBudget = document.querySelector('.cancel-budget-button');
export const expenseDialog = document.querySelector('.expense-dialog');




export const selectCurrency = document.querySelector('.currency-select');

export const remainingDisplay = document.querySelector('.remaining-display');
export const budgetDisplay = document.querySelector('.budget-display');

export const expenseList = document.querySelector('.expense-list');
export const budgetList = document.querySelector('.budget-list');
export const inputBudgetName = document.querySelector('.input-budget-name');
export const inputBudget = document.querySelector('.input-budget');

export const subContainer = document.querySelector('.sub-container');
export const budgetForm = document.querySelector('.budget-form');
export const expenseForm = document.querySelector('.expense-form');

//logAll();
startApp();

//==========================Event Listeners ==========================

budgetForm.addEventListener("submit", function(event) {
    event.preventDefault();
    addBudget();
    updateDisplay();
    dialogAddBudget.close();
});

buttonCancelBudget.addEventListener("click", function() {
    dialogAddBudget.close();
});

buttonSaveBudget.addEventListener("click", function() {
    addBudget();
    updateDisplay();
    dialogAddBudget.close();
});

buttonAddBudget.addEventListener("click", function() {
    dialogAddBudget.showModal();
});

inputBudget.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addBudget();
        updateDisplay();
    }
});


buttonAddExpense.addEventListener("click", function() {
    addExpense();
});

buttonClearExpenses.addEventListener("click", function() {
    clearExpenses();
    updateDisplay();
});

buttonClearBudget.addEventListener("click", function() {
    clearBudget();
    updateDisplay();
});

selectCurrency.addEventListener("change", function() {
    setLocale();
    updateDisplay();
});

selectSortMethodButton.addEventListener("change", function() {
    dataState.sortingMethod = selectSortMethodButton.value;
    updateDisplay();
});

selectSortOrderButton.addEventListener("change", function() {
    dataState.sortingOrder = selectSortOrderButton.value;
    updateDisplay();
});

selectFilterButton.addEventListener("change", function() {
    dataState.filteringMethod = selectFilterButton.value;
    updateDisplay();
});


//testing event delegation method
subContainer.addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (!button) {
        return;
    } // Exit if the clicked element is not a button
    if (button.classList.contains("list-item-delete-button")) {
        const expenseId = button.closest("li").id;
        deleteExpense(Number(expenseId));
        updateDisplay();
    }
    if (button.classList.contains("list-item-edit-button")) {
        const expenseId = button.closest("li").id;
        console.log("Edit button clicked for expenseId: ", expenseId);
        editExpense(Number(expenseId));
    }
});

expenseDialog.addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (button?.classList.contains("cancel-expense-input")) {
        cancelExpenseInput();
        updateDisplay();
    }
});

// Handle forms created dynamically inside the expense dialog.
expenseDialog.addEventListener("submit", function(event) {
    event.preventDefault();
    const form = event.target.closest("form");
    if (!form) {
        return;
    }  
    if (form.classList.contains("expense-form")) {
        const editingExpenseId = form.dataset.editingExpenseId;
        const editingExpense = editingExpenseId
            ? dataState.expenseArray.find(expense => expense.id === Number(editingExpenseId))
            : null;
        getFormData(form, editingExpense);
        updateDisplay();
    }
});
    
//======================Fucntions=========================


//function logAll() { }

export function setLocale(locale = dataState.locale, currency = dataState.currency) {
    dataState.currency = selectCurrency.value;

    if (selectCurrency.value === "PHP") {
        dataState.locale = "en-PH";
    }
    else if (selectCurrency.value === "USD") {
        dataState.locale = "en-US";
    }
    else {
        console.log("Invalid currency selected");
    }
    updateDisplay();
}

function startApp () {
    useInitialData();
    dataState.listToDisplay = dataState.expenseArray;
    dataState.sortingMethod = selectSortMethodButton.value;
    dataState.sortingOrder = selectSortOrderButton.value;
    dataState.filteringMethod = selectFilterButton.value;
    console.table("selectFilterButton.value: ", selectFilterButton.value);
    console.table("dataState.sortingOrder: ", dataState.sortingOrder);
    console.table("dataState.filteringMethod: ", dataState.filteringMethod);
    updateDisplay();
    
}

function useInitialData() {
    dataState.expenseArray = initialExpenseArray;
    dataState.budgetArray = initialBudgetArray;
    dataState.budget = initialBudgetArray.reduce(
        (total, budget) => total + Number(budget.amount),
        0
    );
}