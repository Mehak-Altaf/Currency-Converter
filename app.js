const BASE_URL = "https://api.currencyapi.com/v3/latest?apikey=cur_live_byJua2jIp929MCqvpW5GcvNnpS0KIZvW8D1nQxi5";

const dropdowns = document.querySelectorAll(".select-container select");
const btn = document.querySelector("button");
const msg = document.querySelector(".msg");
const amountInput = document.querySelector("input");

for (let select of dropdowns) {
    for (let curr in countryList) {
        let option = document.createElement("option");
        option.value = curr;
        option.innerText = curr;
        select.append(option);
    }

    if (select.name === "from") {
        select.value = "USD";
    } else if (select.name === "to") {
        select.value = "PKR";
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

const updateFlag = (element) => {
    let currencyCode = element.value;
    let countryCode = countryList[currencyCode];
    let img = element.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
};

btn.addEventListener("click", async () => {
    let amountValue = amountInput.value;
    let from = dropdowns[0].value;
    let to = dropdowns[1].value;

    if (amountValue === "" || amountValue < 1) {
        msg.innerText = "❌ Please enter a valid amount!";
        msg.style.background = "red";
        return;
    }

    msg.innerText = "⏳ Fetching latest rate...";
    msg.style.background = "#4b5563";

    let response = await fetch(`${BASE_URL}&base_currency=${from}`);
    let data = await response.json();

    let rate = data.data[to].value;
    let finalAmount = (amountValue * rate).toFixed(2);

    msg.style.background = "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)";
    msg.innerText = `${amountValue} ${from} = ${finalAmount} ${to}`;
});

function swapCurrencies() {
    let temp = dropdowns[0].value;
    dropdowns[0].value = dropdowns[1].value;
    dropdowns[1].value = temp;

    updateFlag(dropdowns[0]);
    updateFlag(dropdowns[1]);
}
