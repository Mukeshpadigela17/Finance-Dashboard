let transactions = [
{date:"2026-03-01", amount:5000, category:"Salary", type:"income"},
{date:"2026-03-02", amount:1200, category:"Food", type:"expense"},
{date:"2026-03-03", amount:800, category:"Transport", type:"expense"},
{date:"2026-03-04", amount:2000, category:"Freelance", type:"income"},
{date:"2026-03-05", amount:1500, category:"Shopping", type:"expense"}
];

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expenses");
const tableBody = document.getElementById("tableBody");

function updateSummary() {
let income = 0, expense = 0;

transactions.forEach(t => {
if(t.type === "income") income += t.amount;
else expense += t.amount;
});

incomeEl.innerText = income;
expenseEl.innerText = expense;
balanceEl.innerText = income - expense;
}

function renderTable() {
tableBody.innerHTML = "";

let search = document.getElementById("search").value.toLowerCase();
let filter = document.getElementById("filter").value;

transactions
.filter(t => (filter === "all" || t.type === filter))
.filter(t => t.category.toLowerCase().includes(search))
.forEach(t => {
let row = `<tr>         <td>${t.date}</td>         <td>${t.amount}</td>         <td>${t.category}</td>         <td>${t.type}</td>       </tr>`;
tableBody.innerHTML += row;
});
}

function generateInsights() {
let categories = {};

transactions.forEach(t => {
if(t.type === "expense") {
categories[t.category] = (categories[t.category] || 0) + t.amount;
}
});

let maxCategory = Object.keys(categories).reduce((a,b) =>
categories[a] > categories[b] ? a : b
);

document.getElementById("insights").innerHTML =
`<div class="insights">Highest spending: ${maxCategory}</div>`;
}

function setupCharts() {
let dates = transactions.map(t => t.date);
let amounts = transactions.map(t => t.amount);

new Chart(document.getElementById("lineChart"), {
type: "line",
data: {
labels: dates,
datasets: [{label:"Amount", data: amounts}]
}
});

let categoryData = {};
transactions.forEach(t => {
if(t.type === "expense") {
categoryData[t.category] = (categoryData[t.category] || 0) + t.amount;
}
});

new Chart(document.getElementById("pieChart"), {
type: "pie",
data: {
labels: Object.keys(categoryData),
datasets: [{data: Object.values(categoryData)}]
}
});
}

// Events
document.getElementById("search").addEventListener("input", renderTable);
document.getElementById("filter").addEventListener("change", renderTable);

document.getElementById("role").addEventListener("change", (e) => {
let role = e.target.value;
document.getElementById("addBtn").style.display =
role === "admin" ? "inline-block" : "none";
});

document.getElementById("addBtn").addEventListener("click", () => {
let amount = prompt("Enter amount");
let category = prompt("Enter category");
let type = prompt("income/expense");

if(!amount || !category || !type) return;

transactions.push({
date: new Date().toISOString().split("T")[0],
amount: Number(amount),
category,
type
});

updateSummary();
renderTable();
generateInsights();
});

// Initial Load
updateSummary();
renderTable();
generateInsights();
setupCharts();
