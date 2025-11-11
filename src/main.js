const firstParagraph = document.getElementById("first-description");
const secondParagraph = document.getElementById("second-description");
const thirdParagraph = document.getElementById("third-description");
const fourthParagraph = document.getElementById("fourth-description");

const firstBtn = document.getElementById("first-expand");
const secondBtn = document.getElementById("second-expand");
const thirdBtn = document.getElementById("third-expand");
const fourthBtn = document.getElementById("fourth-expand");

const firstimg = document.getElementById("first-img");
const secondimg = document.getElementById("second-img");
const thirdimg = document.getElementById("third-img");
const fourthimg = document.getElementById("fourth-img")


firstBtn.addEventListener("click", expand1) 
function expand1() {
    if (firstParagraph.className.includes('show-expand')) {

        firstParagraph.classList.replace("show-expand", "hide-expand");
    } else {
        firstParagraph.classList.replace("hide-expand", "show-expand");
    }
}

secondBtn.addEventListener("click", expand2)
function expand2() {
    if (secondParagraph.className.includes('show-expand')) {
        secondParagraph.classList.replace("show-expand", "hide-expand");
    } else {
        secondParagraph.classList.replace("hide-expand", "show-expand");
    }
}

thirdBtn.addEventListener("click", expand3)
function expand3() {
    if (thirdParagraph.className.includes('show-expand')) {
        thirdParagraph.classList.replace("show-expand", "hide-expand");
    } else {
        thirdParagraph.classList.replace("hide-expand", "show-expand");
    }
}

fourthBtn.addEventListener("click", expand4)
function expand4() {
    if (fourthParagraph.className.includes('show-expand')) {
        fourthParagraph.classList.replace("show-expand", "hide-expand");
    } else {
        fourthParagraph.classList.replace("hide-expand", "show-expand");
    }
}