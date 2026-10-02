import { dataState } from "./dataState.js";
import { updateDisplay, cancelExpenseInput } from "./displayer.js";
import { elementBuilder, buildExpenseForm } from "./elementBuilder.js";
import {subContainer, expenseList} from "./home.js";
import { Expense, addExpenseData, updateExpenseData } from "./expense.js";

//shows the form for adding or editing an expense object
export function showExpenseForm(editingExpense = null) {

    console.log("editingExpense Exists: ", editingExpense !== null);
    const form = buildExpenseForm(editingExpense);

    //shows the form in the subContainer, replacing the expense list
    subContainer.replaceChildren(form);
    
    //fpcus the amount input field when the form is displayed
    form.elements.amount.focus();

    //add event listener to the form submit event, to get the data from the form and add it to the expense array
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (editingExpense !== null) { 
            getFormData(form, editingExpense);
        }
        else {
            getFormData(form);
        }
        subContainer.replaceChildren(expenseList);
        removeForm();
        updateDisplay();
    });
}


//get the form data and create a new expense object
export function getFormData(form, editingExpense = null) {
    console.log("getting form data");

    const category = form.elements.category.value.trim()? form.elements.category.value.trim() : "Miscellaneous";
    const description = form.elements.description.value.trim()? form.elements.description.value.trim() : "No description provided";
    const amount = form.elements.amount.value.trim();
    const dateInput = form.elements.date.value.trim();
    const date = dateInput ? Temporal.PlainDateTime.from(dateInput) : Temporal.Now.plainDateTimeISO();
    const newExpense = new Expense(amount, category, description, date);
    
    if (editingExpense !== null) {
        updateExpenseData(editingExpense.id, newExpense);
        form.reset();
    }
    else {
        addExpenseData(newExpense)
    };
    form.reset();
    removeForm();
}


export function removeForm() {
    subContainer.replaceChildren(expenseList); 
}