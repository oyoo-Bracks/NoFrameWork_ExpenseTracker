
import { dataState } from "./dataState.js";
import {selectSortMethodButton, selectSortOrderButton, selectFilterButton} from "./home.js";

//creates the form element for adding and editing an expense object
export function buildExpenseForm(editingExpense = null) {

    console.table("editingExpense Exists: ", editingExpense !== null);
    
    const form = elementBuilder('form', 'expense-form', '');
    const expenseCategory = elementBuilder('input', 'expense-category', '');
    expenseCategory.id = "expense-category";
    expenseCategory.placeholder = "ex: (Food, Transportation, Utilities)";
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

//creates the list element for each expense object created
export function expenseListElemItemBuilder(expenseObject) {
    const listElem = elementBuilder("li", "list-item", "");
    listElem.id = expenseObject.id;
    const listContainer = elementBuilder("div", "list-container", "");
    const categoryElem = elementBuilder("span", "list-item-category", expenseObject.category);
    const descriptionElem = elementBuilder("span", "list-item-description", expenseObject.description);
    const amountElem = elementBuilder("span", "list-item-amount", formatCurrency(expenseObject.amount));
    const dateElem = elementBuilder("span", "list-item-date", expenseObject.date.toLocaleString(dataState.locale, { dateStyle: 'short', timeStyle: 'short' }));
    const editButton = elementBuilder("button", "list-item-edit-button", "Edit");
    const deleteButton = elementBuilder("button", "list-item-delete-button", "Delete");

    listContainer.replaceChildren(amountElem, categoryElem, descriptionElem, dateElem, editButton, deleteButton);
    listElem.append(listContainer);

    return listElem;
}

export function budgetListElemItemBuilder(budgetObject) {
    const listElem = elementBuilder("li", "budget-list-item", "");
    const nameElem = elementBuilder("span", "budget-list-item-name", budgetObject.name);
    const amountElem = elementBuilder("span", "budget-list-item-amount", formatCurrency(budgetObject.amount));
    const dateElem = elementBuilder(
        "span",
        "budget-list-item-date",
        budgetObject.date.toLocaleString(dataState.locale, { dateStyle: "short", timeStyle: "short" })
    );

    listElem.replaceChildren(nameElem, amountElem, dateElem);
    return listElem;
}

export function elementBuilder(tag, className, textContent) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = textContent;
    return element;
}

export function formatCurrency(amount) {
    const amountNum = Number(amount);
    return amountNum.toLocaleString(dataState.locale, {
        style: 'currency',
        currency: dataState.currency
    });
}

export function buildFilterOptions() {
    const selectedFilter = dataState.filteringMethod || selectFilterButton.value || "all";
    const uniqueCategories = [...new Set(
        dataState.expenseArray.map(expense => expense.category)
    )];

    const allOption = elementBuilder("option", "filter-option", "All");
    allOption.value = "all";

    const categoryOptions = uniqueCategories.map(category => {
        const option = elementBuilder("option", "filter-option", category);
        option.value = category;
        return option;
    });

    selectFilterButton.replaceChildren(allOption, ...categoryOptions);
    dataState.filteringMethod = uniqueCategories.includes(selectedFilter)
        ? selectedFilter
        : "all";
    selectFilterButton.value = dataState.filteringMethod;
}

export function buildSortOrderOptions() {
    const selectedOrder = dataState.sortingOrder || selectSortOrderButton.value || "descending";
    const orderLabels = dataState.sortingMethod === "amount"
        ? {
            descending: "Most Expensive",
            ascending: "Least Expensive"
        }
        : {
            descending: "Newest to Oldest",
            ascending: "Oldest to Newest"
        };

    const orderOptions = ["descending", "ascending"].map(order => {
        const option = elementBuilder("option", "sort-order-option", orderLabels[order]);
        option.value = order;
        return option;
    });

    selectSortOrderButton.replaceChildren(...orderOptions);
    dataState.sortingOrder = selectedOrder;
    selectSortOrderButton.value = selectedOrder;
}
