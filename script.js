const cards = document.querySelectorAll(".card");
const buttons = document.querySelectorAll(".timeframe-btn");

let data = [];
let currentTimeframe = "weekly";

fetch("data.json")
  .then((res) => res.json())
  .then((json) => {
    data = json;
    updateUI();
  });

document.getElementById("weekly-btn").classList.add("active");

function updateUI() {
  cards.forEach((card, index) => {
    const top = card.querySelector(".card__top");
    const hours = card.querySelector(".card__hours");
    const previous = card.querySelector(".card__previous");

    top.style.backgroundColor = data[index].color;

    const timeframeData = data[index].timeframes[currentTimeframe];
    hours.textContent = `${timeframeData.current}hrs`;

    const label =
      currentTimeframe === "daily"
        ? "Yesterday"
        : currentTimeframe === "weekly"
        ? "Last week"
        : "Last month";

    previous.textContent = `${label} - ${timeframeData.previous}hrs`;
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");

    if (button.id == "daily-btn") currentTimeframe = "daily";
    if (button.id == "weekly-btn") currentTimeframe = "weekly";
    if (button.id == "monthly-btn") currentTimeframe = "monthly";

    updateUI();
  });
});
