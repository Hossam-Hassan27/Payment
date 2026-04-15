
const holderInput = document.getElementById("card-holder");
const numberInput = document.getElementById("card-number");
const expiryInput = document.getElementById("card-expiry");
const cvvInput = document.getElementById("card-cvv");


const nameDisplay = document.getElementById("card-name-display");
const numberDisplay = document.getElementById("card-number-display");
const expiryDisplay = document.getElementById("card-expiry-display");
const cvvDisplay = document.getElementById("card-cvv-display");


const cardInner = document.querySelector(".card-inner");

holderInput.addEventListener("input", function () {
  nameDisplay.innerText = holderInput.value || "FULL NAME";
});


numberInput.addEventListener("input", function () {
  numberDisplay.innerText =
    numberInput.value || "•••• •••• •••• ••••";
});


expiryInput.addEventListener("input", function () {
  expiryDisplay.innerText = expiryInput.value || "MM/YY";
});


cvvInput.addEventListener("input", function () {
  cvvDisplay.innerText = cvvInput.value || "•••";
});

cvvInput.addEventListener("focus", function () {
  cardInner.classList.add("flipped");
});

cvvInput.addEventListener("blur", function () {
  cardInner.classList.remove("flipped");
});