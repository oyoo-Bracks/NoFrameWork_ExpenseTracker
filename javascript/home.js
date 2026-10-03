import { addIncome ,clearIncome} from "./income.js";
import { updateDisplay, cancelExpenseInput } from "./displayer.js";
import { clearExpenses, addExpense, deleteExpense, editExpense } from "./expense.js";
import {dataState} from "./dataState.js";
import { getFormData, removeForm } from "./formOperations.js";
import { initialExpenseArray, initialIncome } from "./initialData.js";

// =========================DOM Elements ==========================
export const buttonAddIncome = document.querySelector('.button-add-income');
export const buttonAddExpense = document.querySelector('.button-add-expenses');
export const buttonClearExpenses = document.querySelector('.button-clear-expenses');
export const buttonClearIncome = document.querySelector('.button-clear-income');
export const buttonDeleteExpense = document.querySelectorAll('.list-item-delete-button');
export const selectSortMethodButton = document.querySelector('.sort-select');
export const selectSortOrderButton = document.querySelector('.order-select');
export const selectFilterButton = document.querySelector('.filter-select');


export const selectCurrency = document.querySelector('.currency-select');

export const remainingDisplay = document.querySelector('.remaining-display');
export const incomeDisplay = document.querySelector('.income-display');

export const expenseList = document.querySelector('.expense-list');
export const inputIncome = document.querySelector('.input-income');

export const subContainer = document.querySelector('.sub-container');

//logAll();
startApp();

//==========================Event Listeners ==========================

buttonAddIncome.addEventListener("click", function() {
    addIncome();
    updateDisplay();
});

inputIncome.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addIncome();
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

buttonClearIncome.addEventListener("click", function() {
    clearIncome();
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
    if (button.classList.contains("cancel-expense-input")) {
        cancelExpenseInput();
        updateDisplay();
    }
});

//adding event listener to form 
subContainer.addEventListener("submit", function(event) {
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
        subContainer.replaceChildren(expenseList);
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
    dataState.income = initialIncome;
}