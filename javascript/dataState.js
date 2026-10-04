export const dataState = {
    budget : 0,
    budgetArray : [],
    budgetIdCounter : 0,
    expenseArray : [],
    listToDisplay : [],
    locale : "en-PH",
    currency : "PHP",
    expenseIdCounter : 0,
    sortingMethod : "",
    sortingOrder : "",
    filteringMethod : "",
    get remaining() {
        return this.budget - this.expenseArray.reduce((total, expense) => total + Number(expense.amount), 0);
    }
};
