import {dataState} from "./dataState.js";
import {selectFilterButton} from "./home.js";

export function sortExpenses() {
    switch (dataState.sortingMethod) {
       case "date":
            dataState.expenseArray.sort((a, b) => {
                if (dataState.sortingOrder === "ascending") {  
                   return Temporal.PlainDateTime.compare(a.date, b.date);
                } else {
                   return Temporal.PlainDateTime.compare(b.date, a.date);
                }
            });
            break;
        case "amount":
            dataState.expenseArray.sort((a, b) => {
                if (dataState.sortingOrder === "ascending") {   
                    return a.amount - b.amount;
                } else {
                    return b.amount - a.amount;
                }  
            });
            break;

        default:
            break;
    }
}

export function filterExpenses() {
    if (dataState.filteringMethod === "all") {
        dataState.listToDisplay = dataState.expenseArray;
    }
    else {
        dataState.listToDisplay = dataState.expenseArray.filter(
            expense => expense.category === dataState.filteringMethod
        );
    }
    selectFilterButton.value = dataState.filteringMethod;
}