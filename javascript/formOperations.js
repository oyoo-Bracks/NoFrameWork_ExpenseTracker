import { dataState } from "./dataState.js";
import { updateDisplay, cancelExpenseInput } from "./displayer.js";
import { elementBuilder, buildExpenseForm } from "./elementBuilder.js";
import { expenseDialog } from "./home.js";
import { Expense, addExpenseData, updateExpenseData } from "./expense.js";

//shows the form for adding or editing an expense object
export function showExpenseForm(editingExpense = null) {
    console.log("showExpenseForm called");

    console.log("editingExpense Exists: ", editingExpense !== null);
    let form;
    if (editingExpense !== null) {
        console.table("Editing existing expense via form", editingExpense);
        form = buildExpenseForm(editingExpense);
        form.dataset.editingExpenseId = String(editingExpense.id);
    }

    else {
        console.log("Creating new expense form");
        form = buildExpenseForm();
    }

    expenseDialog.replaceChildren(form);
    expenseDialog.showModal();

    //fpcus the amount input field when the form is displayed
    form.elements.amount.focus();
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
    }
    else {

        addExpenseData(newExpense)
    };
    form.reset();
    removeForm();
}
export function removeForm() {
    if (expenseDialog.open) {
        expenseDialog.close();
    }
    expenseDialog.replaceChildren();
}
