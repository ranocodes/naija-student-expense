const budgetInput = document.getElementById("budget");
const budgetBtn = document.getElementById("budget-btn");

const totalBudget = document.getElementById("total-budget");
const totalExpenses = document.getElementById("total-expenses");
const remainingBudget = document.getElementById("remaining-budget");

const expenseForm = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");

let budget = Number(localStorage.getItem("budget")) || 0;

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function formatMoney(amount) {
  return "₦" + amount.toLocaleString("en-NG");
}

function saveData() {
  localStorage.setItem("budget", budget);
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

budgetBtn.addEventListener("click", function () {
  const newBudget = Number(budgetInput.value);

  if (newBudget <= 0) {
    alert("Please enter a valid budget");
    return;
  }

  budget = newBudget;

  saveData();
  updateSummary();

  budgetInput.value = "";
});

expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const description = document.getElementById("description").value;
  const amount = Number(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  const payment = document.getElementById("payment").value;

  if (amount <= 0 || !Number.isFinite(amount)) {
    alert("Please enter a valid amount");
    return;
  }

  const expense = {
    id: Date.now(),
    description: description,
    amount: amount,
    category: category,
    payment: payment,
  };

  expenses.push(expense);

  saveData();
  updateSummary();
  displayExpenses();

  expenseForm.reset();
});

function updateSummary() {
  let total = 0;

  for (let i = 0; i < expenses.length; i++) {
    total += expenses[i].amount;
  }

  totalBudget.textContent = formatMoney(budget);
  totalExpenses.textContent = formatMoney(total);
  remainingBudget.textContent = formatMoney(budget - total);
}

function displayExpenses() {
  expenseList.innerHTML = "";

  if (expenses.length === 0) {
    expenseList.innerHTML = "<p>No expenses added yet.</p>";
    return;
  }

  for (let i = 0; i < expenses.length; i++) {
    const expense = expenses[i];

    const expenseItem = document.createElement("div");
    expenseItem.className = "expense-item";

    expenseItem.innerHTML = `
            <div>
                <h3>${expense.description}</h3>
                <p>${expense.category} | ${expense.payment}</p>
            </div>

            <div>
                <span class="expense-amount">
                    ${formatMoney(expense.amount)}
                </span>

                <button class="delete-btn" onclick="deleteExpense(${expense.id})">
                    Delete
                </button>
            </div>
        `;

    expenseList.appendChild(expenseItem);
  }
}

function deleteExpense(id) {
  expenses = expenses.filter(function (expense) {
    return expense.id !== id;
  });

  saveData();
  updateSummary();
  displayExpenses();
}

updateSummary();
displayExpenses();
