let count = 0;

const button = document.getElementById("cookie-button");
const counter = document.getElementById("counter");

button.addEventListener("click", () => {
    count++;
    counter.textContent = `Cliques: ${count}`;
});