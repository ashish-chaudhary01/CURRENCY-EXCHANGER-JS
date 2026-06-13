const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropDown = document.querySelectorAll(".drop-down select");
let btn = document.querySelector("button");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector(".result");

for (let select of dropDown) {
  for (code in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = code;
    newOption.value = code;
    if (select.name === "From" && code === "USD") {
      newOption.selected = "selected";
    }
    if (select.name === "To" && code === "INR") {
      newOption.selected = "selected";
    }
    select.appendChild(newOption);
  }

  select.addEventListener("change", (e) => {
    updateFlag(e.target);
  });
}

const updateFlag = (element) => {
  let currCode = element.value;
  let countrycode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

const updateExchangeRate = async () => {
  let amount = document.querySelector("input");
  let amountValue = amount.value;
  if (amountValue === "" || amountValue < 0) {
    amount.value = "1";
    amountValue = 1;
  }
  try {
    const URL = `${BASE_URL}/${fromcurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];
    let finalAmount = amountValue * rate;
    msg.innerText = `${amountValue} ${fromcurr.value} : ${finalAmount.toFixed(2)} ${tocurr.value}`;
  } catch (e) {
    console.log(e);
  }
};

btn.addEventListener("click", () => {
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
});
