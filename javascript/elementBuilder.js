
import { dataState } from "./dataState.js";
import { selectSortOrderButton, selectFilterButton, categoryDataList} from "./home.js";

//creates the list element for each expense object created
export function expenseListElemItemBuilder(expenseObject) {
    const listElem = elementBuilder("li", "list-item", "");
    listElem.id = expenseObject.id;
    const listContainer = elementBuilder("div", "list-container", "");
    const categoryElem = elementBuilder("span", "list-item-category", expenseObject.category);
    const descriptionElem = elementBuilder("span", "list-item-description", expenseObject.description);
    const amountElem = elementBuilder("span", "list-item-amount", formatCurrency(expenseObject.amount));
    const dateElem = elementBuilder("span", "list-item-date", expenseObject.date.toLocaleString(dataState.locale, { dateStyle: "medium"}));
   

    const divForListItems = elementBuilder("div", "list-item-container-div", "");
    divForListItems.replaceChildren(amountElem, categoryElem, descriptionElem, dateElem);
   

    const editButton = elementBuilder("button", "list-item-edit-button", "✎ Edit");
    editButton.title = "Edit expense";
    const deleteButton = elementBuilder("button", "list-item-delete-button", "× Delete");
    deleteButton.title = "Delete expense";

    const divForButtons = elementBuilder("div", "list-item-button-container-div", "");
    divForButtons.replaceChildren(editButton, deleteButton);

    listContainer.replaceChildren(divForListItems, divForButtons);
    listElem.append(listContainer);

    return listElem;
}

export function budgetListElemItemBuilder(budgetObject) {
    const listElem = elementBuilder("li", "budget-list-item", "");
    listElem.id = budgetObject.id;
    const nameElem = elementBuilder("span", "budget-list-item-name", budgetObject.name);
    const amountElem = elementBuilder("span", "budget-list-item-amount", formatCurrency(budgetObject.amount));
    const dateElem = elementBuilder(
        "span",
        "budget-list-item-date",
        budgetObject.date.toLocaleString(dataState.locale, { dateStyle: "medium" })
    );
    const editButton = elementBuilder("button", "budget-list-item-edit-button", "✎ Edit");
    editButton.title = "Edit budget";
    const deleteButton = elementBuilder("button", "budget-list-item-delete-button", "× Delete");
    deleteButton.title = "Delete budget";

    const budgetListItemDiv = elementBuilder("div", "budget-list-item-container-div", "");
    budgetListItemDiv.replaceChildren(nameElem, amountElem, dateElem);

    const budgetButtonDiv = elementBuilder("div", "budget-list-item-button-container-div", "");
    budgetButtonDiv.replaceChildren(editButton, deleteButton);

    listElem.replaceChildren(budgetListItemDiv, budgetButtonDiv);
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

export function buildCategoryOptions() {
    const options = dataState.expenseArray.map(expense => { return expense.category });
    const uniqueCategories = [...new Set(options)];
    const defaultOption1 = elementBuilder("option", "category-option", "Food");
    const defaultOption2 = elementBuilder("option", "category-option", "Transportation");
    const defaultOption3 = elementBuilder("option", "category-option", "Utilities");

    const allOptions = [defaultOption1, defaultOption2, defaultOption3];


    const optionsToAppend = uniqueCategories.map(category => {
        const option = elementBuilder("option", "category-option", category);
        option.value = category;
        return option;
    });

    allOptions.push(...optionsToAppend);
    const uniqueOptions = [...new Set(allOptions.map(option => option.value))].map(value => {
        return allOptions.find(option => option.value === value);
    });
    categoryDataList.replaceChildren(...uniqueOptions);
}