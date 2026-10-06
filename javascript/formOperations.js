import { expenseDialog } from "./home.js";
import { Expense, addExpenseData, updateExpenseData } from "./expense.js";
import { showNotification } from "./notification.js";

// Opens the static expense dialog for adding or editing an expense.
export function openExpenseDialog(editingExpense = null) {
    const form = expenseDialog.querySelector(".expense-form");

    form.reset();
    delete form.dataset.editingExpenseId;

    if (editingExpense !== null) {
        form.dataset.editingExpenseId = String(editingExpense.id);
        form.elements.amount.value = editingExpense.amount;
        form.elements.category.value = editingExpense.category;
        form.elements.description.value = editingExpense.description;
        form.elements.date.value = editingExpense.date.toPlainDate().toString();
    }

    expenseDialog.showModal();
    form.elements.amount.focus();
}

// Reads the form data and creates or updates an expense.
export function getFormData(form, editingExpense = null) {
    const category = form.elements.category.value.trim()
        ? form.elements.category.value.trim()
        : "Miscellaneous";
    const description = form.elements.description.value.trim()
        ? form.elements.description.value.trim()
        : "No description provided";
    const amount = form.elements.amount.value.trim();
    const dateInput = form.elements.date.value.trim();
    const date = dateInput
        ? Temporal.PlainDateTime.from(dateInput)
        : Temporal.Now.plainDateTimeISO();

    
    const newExpense = new Expense(amount, category, description, date);
    console.log("Editing Expense: ", editingExpense);
    console.log("New Expense: ", newExpense);

    if (editingExpense !== null) {
        const expense = new Expense(amount, category, description, date, editingExpense.id);
        updateExpenseData(editingExpense.id, expense);
        showNotification("Expense updated successfully!", "success");
    } else {
        addExpenseData(newExpense);
        showNotification("Expense added successfully!", "success");
    }

}

export function closeExpenseDialog() {
    if (expenseDialog.open) {
        expenseDialog.close();
    }

    const form = expenseDialog.querySelector(".expense-form");
    form.reset();
    delete form.dataset.editingExpenseId;
}
