const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("form");

const text = document.getElementById("text");
const amount = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const transaction = {
    text: text.value,
    amount: +amount.value
  };

  transactions.push(transaction);

  updateUI();

  text.value = "";
  amount.value = "";
});

function updateUI() {
  list.innerHTML = "";

  let total = 0;
  let inc = 0;
  let exp = 0;

  transactions.forEach((t, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${t.text} ₹${t.amount}
      <button onclick="deleteTransaction(${index})">X</button>
    `;

    list.appendChild(li);

    total += t.amount;
    if (t.amount > 0) inc += t.amount;
    else exp += t.amount;
  });

  balance.innerText = total;
  income.innerText = inc;
  expense.innerText = Math.abs(exp);
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  updateUI(localStorage.setItem("transactions", JSON.stringify(transactions)));
}
