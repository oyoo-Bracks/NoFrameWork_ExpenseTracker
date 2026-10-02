import { dataState } from "./dataState.js";
import {updateDisplay, elementBuilder, cancelExpenseInput} from "./displayer.js";
import {subContainer, expenseList} from "./home.js";
import { Expense, addExpenseData, updateExpenseData } from "./expense.js";



//runs when add expense button is clicked, shows the form to add an expense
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

export function buildExpenseForm(editingExpense = null) {

    console.table("editingExpense Exists: ", editingExpense !== null);
    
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

    if (editingExpense !== null) {
        console.table("form build editing", editingExpense);
        expenseCategory.value = editingExpense.category;
        expenseDescriptionInput.value = editingExpense.description;
        expenseAmountInput.value = editingExpense.amount;
        expenseDateInput.value = editingExpense.date;
    }

    const submitButton = elementBuilder('button', 'expense-submit-button', 'Save');
    submitButton.type = "submit";
    
    form.append(expenseAmountInput, expenseCategory, categoryDatalist, expenseDescriptionInput, expenseDateInput, submitButton, cancelButton);
    return form;
}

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
}


export function removeForm() {
    subContainer.replaceChildren(expenseList); 
}