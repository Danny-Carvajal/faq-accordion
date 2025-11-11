const firstParagraph = document.getElementById("first-description");
const secondParagraph = document.getElementById("second-description");
const thirdParagraph = document.getElementById("third-description");
const fourthParagraph = document.getElementById("fourth-description");

const firstBtn = document.getElementById("first-expand");
const secondBtn = document.getElementById("second-expand");
const thirdBtn = document.getElementById("third-expand");
const fourthBtn = document.getElementById("fourth-expand");

const firstImg = document.querySelector("#first-img-expand");
const secondImg = document.querySelector("#second-img-expand");
const thirdImg = document.querySelector("#third-img-expand");
const fourthImg = document.querySelector("#fourth-img-expand");

import iconMinus from "./assets/images/icon-minus.svg";
import iconPlus from "./assets/images/icon-plus.svg";
import "./style.css";

firstBtn.addEventListener("click", expand1) 
function expand1() {
    if (firstParagraph.className.includes('show-expand')) {
        firstParagraph.classList.replace("show-expand", "hide-expand");
        firstImg.setAttribute("src", iconPlus);
    } else {
        firstParagraph.classList.replace("hide-expand", "show-expand");
        firstImg.setAttribute("src", iconMinus);
    }
}

secondBtn.addEventListener("click", expand2)
function expand2() {
    if (secondParagraph.className.includes('show-expand')) {
        secondParagraph.classList.replace("show-expand", "hide-expand");
        secondImg.setAttribute("src", iconPlus);
    } else {
        secondParagraph.classList.replace("hide-expand", "show-expand");
        secondImg.setAttribute("src", iconMinus);
    }
}

thirdBtn.addEventListener("click", expand3)
function expand3() {
    if (thirdParagraph.className.includes('show-expand')) {
        thirdParagraph.classList.replace("show-expand", "hide-expand");
        thirdImg.setAttribute("src", iconPlus);
    } else {
        thirdParagraph.classList.replace("hide-expand", "show-expand");
        thirdImg.setAttribute("src", iconMinus);
    }
}

fourthBtn.addEventListener("click", expand4)
function expand4() {
    if (fourthParagraph.className.includes('show-expand')) {
        fourthParagraph.classList.replace("show-expand", "hide-expand");
        fourthImg.setAttribute("src", iconPlus);
    } else {
        fourthParagraph.classList.replace("hide-expand", "show-expand");
        fourthImg.setAttribute("src", iconMinus);
    }
}