const expenseForm = document.querySelector("#expense-form");
const expenseName = document.querySelector("#expense-name");
const expenseAmount = document.querySelector("#expense-amount");
const expenseList = document.querySelector("#expense-list");
const totalAmount = document.querySelector("#total-amount");

let expenses = getFromLocal();
let totalSum = calculateTotal();
updateExpense();
updateTotal();

expenseForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = expenseName.value.trim();
    const amount = parseFloat(expenseAmount.value.trim());

    if (name !== "" && !isNaN(amount) && amount > 0) {
        const newExpense = {
            id: Date.now(),
            name,
            amount
        }
        expenses.push(newExpense); // Pushing new expense to array
        saveToLocal();
        updateExpense();
        updateTotal();

        // Resetting Inputs
        expenseName.value = "";
        expenseAmount.value = "";
    }

})

expenseList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
        const delExpenseId = parseInt(e.target.getAttribute("data-id"));
        expenses = expenses.filter(expense => expense.id !== delExpenseId);

        saveToLocal();
        updateExpense();
        updateTotal();
    }
});

function saveToLocal() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function getFromLocal() {
    return JSON.parse(localStorage.getItem("expenses")) || [];
}

function updateExpense() {
    expenseList.innerHTML = "";
    expenses.forEach(expense => {
        const item = document.createElement("li");
        item.setAttribute("class", "item");
        item.innerHTML = `
        <div class="item-data">
            <p>${expense.name}</p>
            <p>$${expense.amount}</p>
        </div>
        <button data-id="${expense.id}">
            <svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="#B5D0B3"><path d="M261-120q-24.75 0-42.37-17.63Q201-155.25 201-180v-570h-41v-60h188v-30h264v30h188v60h-41v570q0 24-18 42t-42 18H261Zm438-630H261v570h438v-570ZM367-266h60v-399h-60v399Zm166 0h60v-399h-60v399ZM261-750v570-570Z"/></svg>
        </button>
        `;
        expenseList.appendChild(item);

    });
}

function calculateTotal() {
    return expenses.reduce((accu, expense) => accu + expense.amount, 0);
}

function updateTotal() {
    totalSum = calculateTotal();
    totalAmount.textContent = `$${totalSum.toFixed(2)}`;
}