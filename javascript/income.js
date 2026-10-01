import { inputIncome, buttonAddIncome } from "./home.js";
import {dataState} from "./dataState.js";
import { updateIncomeDisplay, updateRemainingDisplay} from "./displayer.js";

export function addIncome() {
    console.log("Add Income BTN clicked");
    const incomeValue = Number(inputIncome.value.trim());
    dataState.income +=incomeValue;
    dataState.remaining += incomeValue;
    updateRemainingDisplay(dataState.remaining);
    updateIncomeDisplay(dataState.income);
    inputIncome.value = "";

}


