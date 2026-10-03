import { inputIncome } from "./home.js";
import {dataState} from "./dataState.js";

export function addIncome() {
    console.log("Add Income BTN clicked");
    const incomeValue = Number(inputIncome.value.trim());
    dataState.income +=incomeValue;
    inputIncome.value = "";
}

export function clearIncome() {
    console.log("Clear Income BTN clicked");
    dataState.income = 0;
}


