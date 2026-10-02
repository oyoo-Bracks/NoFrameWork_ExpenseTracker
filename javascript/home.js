import { addIncome ,clearIncome} from "./income.js";
import { showExpenseForm, updateExpenseListDisplay, updateIncomeDisplay, updateRemainingDisplay } from "./displayer.js";
import { clearExpenses } from "./expense.js";
import {dataState} from "./dataState.js";

// capturing dom elements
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

logAll();
updateExpenseListDisplay();
updateRemainingDisplay();
updateIncomeDisplay();

buttonAddIncome.addEventListener("click", addIncome);

buttonAddExpense.addEventListener("click", showExpenseForm);

buttonClearExpenses.addEventListener("click", clearExpenses);

buttonClearIncome.addEventListener("click", clearIncome);

selectCurrency.addEventListener("change", () => {
    setLocale();
    updateRemainingDisplay();
    updateIncomeDisplay();
    updateExpenseListDisplay();
});


function logAll() {
    console.table("Add Income BTN: ", buttonAddIncome);
    console.table("Add Expense BTN: ", buttonAddExpense);
    console.table("Clear Expenses BTN: ", buttonClearExpenses);
    console.table("Remaining Display: ", remainingDisplay);
    console.table("Income Display: ", incomeDisplay);
    console.table("Expense List: ", expenseList);
    console.table("Input Income: ", inputIncome);

}

export function setLocale(locale = dataState.locale, currency = dataState.currency) {
    dataState.currency = selectCurrency.value;

    if (selectCurrency.value === "PHP") {
        dataState.locale = "en-PH";
    }
    else if (selectCurrency.value === "USD") {
        dataState.locale = "en-US";
    }
    
    updateIncomeDisplay();
    updateRemainingDisplay();    
    updateExpenseListDisplay();
}

export function addEventListenerToButtons(buttons, eventType, callback, callbackArgs = null) {
    buttons.addEventListener(eventType, function() {
        callback(callbackArgs);
    });
}
