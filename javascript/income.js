import { inputIncome, buttonAddIncome } from "./home.js";
import {dataState} from "./dataState.js";
import { updateDisplay} from "./displayer.js";

export function addIncome() {
    console.log("Add Income BTN clicked");
    const incomeValue = Number(inputIncome.value.trim());
    dataState.income +=incomeValue;
    dataState.remaining += incomeValue;
    inputIncome.value = "";
    updateDisplay();

}

export function clearIncome() {
    console.log("Clear Income BTN clicked");
    dataState.income = 0;
    dataState.remaining = 0;
    updateDisplay();
}


