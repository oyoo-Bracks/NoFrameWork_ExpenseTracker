import { addBudget, clearBudget, deleteBudget, editBudget } from "./budget.js";
import { updateDisplay } from "./displayer.js";
import { clearExpenses, addExpense, deleteExpense, editExpense } from "./expense.js";
import {dataState} from "./dataState.js";
import { closeExpenseDialog, getFormData } from "./formOperations.js";
import { initialExpenseArray, initialBudgetArray } from "./initialData.js";
import { showNotification } from "./notification.js";

// =========================DOM Elements ==========================
export const buttonAddBudget = document.querySelector('.button-add-budget');
export const buttonAddExpense = document.querySelector('.button-add-expenses');
export const buttonClearExpenses = document.querySelector('.button-clear-expenses');
export const buttonClearBudget = document.querySelector('.button-clear-budget');
export const selectSortMethodButton = document.querySelector('.sort-select');
export const selectSortOrderButton = document.querySelector('.order-select');
export const selectFilterButton = document.querySelector('.filter-select');

//========================Budget Dialog ==========================
export const dialogAddBudget = document.querySelector('.budget-dialog');
export const buttonCancelBudget = document.querySelector('.cancel-budget-button');
export const expenseDialog = document.querySelector('.expense-dialog');
export const confirmDialog = document.querySelector('.confirm-dialog');
export const confirmMessage = confirmDialog.querySelector('.confirm-message');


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

export const categoryDataList = document.querySelector('#category-datalist');
export const themeToggleButton = document.querySelector('#theme-toggle');

//logAll();
startApp();

//==========================Event Listeners ==========================



budgetForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const editingBudgetId = budgetForm.dataset.editingBudgetId;
    const editingBudget = editingBudgetId
        ? editBudget(Number(editingBudgetId))
        : null;
    const saved = addBudget(editingBudget);
    if (!saved) {
        return;
    }
    updateDisplay();
    dialogAddBudget.close();
    delete budgetForm.dataset.editingBudgetId;
    showNotification("Budget saved successfully!", "success");
});

buttonCancelBudget.addEventListener("click", function() {
    dialogAddBudget.close();
    budgetForm.reset();
    delete budgetForm.dataset.editingBudgetId;
});

buttonAddBudget.addEventListener("click", function() {
    budgetForm.reset();
    delete budgetForm.dataset.editingBudgetId;
    dialogAddBudget.showModal();
});

buttonAddExpense.addEventListener("click", function() {
    addExpense();
});

buttonClearExpenses.addEventListener("click", function() {
    confirmMessage.textContent = "Are you sure you want to clear all expenses?";
    confirmDialog.dataset.action = "clear-expenses";
    confirmDialog.showModal();
});

buttonClearBudget.addEventListener("click", function() {
    confirmMessage.textContent = "Are you sure you want to clear all budgets?";
    confirmDialog.dataset.action = "clear-budgets";
    confirmDialog.showModal();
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

budgetList.addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }

    const budgetId = Number(button.closest("li").id);
    if (button.classList.contains("budget-list-item-delete-button")) {
        deleteBudget(budgetId);
        updateDisplay();
    }

    if (button.classList.contains("budget-list-item-edit-button")) {
        const budgetToEdit = editBudget(budgetId);
        if (!budgetToEdit) {
            return;
        }
        budgetForm.dataset.editingBudgetId = String(budgetToEdit.id);
        inputBudgetName.value = budgetToEdit.name;
        inputBudget.value = String(budgetToEdit.amount);
        dialogAddBudget.showModal();
        inputBudgetName.focus();
    }
});

confirmDialog.addEventListener("submit", function(event) {
    if (event.submitter.value !== "confirm") {
        delete confirmDialog.dataset.action;
        return;
    }

    if (confirmDialog.dataset.action === "clear-expenses") {
        clearExpenses();
        showNotification("All expenses cleared successfully!", "success");
        
    } else if (confirmDialog.dataset.action === "clear-budgets") {
        clearBudget();
        showNotification("All budgets cleared successfully!", "success");
    }

    delete confirmDialog.dataset.action;
    updateDisplay();
});

expenseDialog.addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (button?.classList.contains("cancel-expense-input")) {
        closeExpenseDialog();
        updateDisplay();
    }
});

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
        closeExpenseDialog();
        updateDisplay();
    }
});
    
//======================Fucntions=========================


//function logAll() { }

// Theme functions
function initializeTheme() {
    const savedTheme = localStorage.getItem('expenseTrackerTheme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
    const themeToggleIcon = themeToggleButton.querySelector('.theme-toggle-icon');
    themeToggleIcon.textContent = theme === 'light' ? '☀️' : '🌙';
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('expenseTrackerTheme', newTheme);
    updateThemeIcon(newTheme);
    
    showNotification(`Theme changed to ${newTheme} mode`, 'info', 1500);
}

// Event Listeners

themeToggleButton.addEventListener('click', toggleTheme);

export function setLocale() {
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
    initializeTheme();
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