import { addIncome ,clearIncome} from "./income.js";
import { updateDisplay, cancelExpenseInput } from "./displayer.js";
import { clearExpenses, addExpense, deleteExpense, editExpense } from "./expense.js";
import {dataState} from "./dataState.js";

// =========================DOM Elements ==========================
export const buttonAddIncome = document.querySelector('.button-add-income');
export const buttonAddExpense = document.querySelector('.button-add-expenses');
export const buttonClearExpenses = document.querySelector('.button-clear-expenses');
export const buttonClearIncome = document.querySelector('.button-clear-income');
export const buttonDeleteExpense = document.querySelectorAll('.list-item-delete-button');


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
});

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
        editExpense(Number(expenseId));
    }
    if (button.classList.contains("cancel-expense-input")) {
        cancelExpenseInput();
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
    
    updateDisplay();
}

function startApp () {
    dataState.listToDisplay = dataState.expenseArray;
    updateDisplay();
}