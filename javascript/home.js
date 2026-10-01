import { addIncome } from "./income.js";
import { showExpenseForm, displayExpenseList } from "./displayer.js";
import { clearExpenses } from "./expense.js";

// capturing dom elements
export const buttonAddIncome = document.querySelector('.button-add-income');
export const buttonAddExpense = document.querySelector('.button-add-expenses');
export const buttonClearExpenses = document.querySelector('.button-clear-expenses');


export const remainingDisplay = document.querySelector('.remaining-display');
export const incomeDisplay = document.querySelector('.income-display');

export const expenseList = document.querySelector('.expense-list');
export const inputIncome = document.querySelector('.input-income');

export const subContainer = document.querySelector('.sub-container');


logAll();
displayExpenseList();

buttonAddIncome.addEventListener("click", addIncome);

buttonAddExpense.addEventListener("click", showExpenseForm);

buttonClearExpenses.addEventListener("click", clearExpenses);


function logAll() {
    console.table("Add Income BTN: ", buttonAddIncome);
    console.table("Add Expense BTN: ", buttonAddExpense);
    console.table("Clear Expenses BTN: ", buttonClearExpenses);
    console.table("Remaining Display: ", remainingDisplay);
    console.table("Income Display: ", incomeDisplay);
    console.table("Expense List: ", expenseList);
    console.table("Input Income: ", inputIncome);

}


