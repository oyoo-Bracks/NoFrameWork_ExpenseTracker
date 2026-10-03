export const dataState = {
    income : 0,
    expenseArray : [],
    listToDisplay : [],
    locale : "en-PH",
    currency : "PHP",
    expenseIdCounter : 0,
    get remaining() {
        return this.income - this.expenseArray.reduce((total, expense) => total + Number(expense.amount), 0);
    }

};