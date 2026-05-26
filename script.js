const expenseTitle = document.querySelector('.expense-title');
const expenseValue = document.querySelector('.expense-value');
const calculateButton = document.querySelector('.calc');
const show = document.querySelector('.show-expense');
const amount = document.querySelector('.amount');
const showExpensesButton = document.querySelector('.heading');
const expenseBox = document.querySelector('.all-expense-box');

let expenseArray = [];

let totalValue = 0;

function storeArray(){
    let str = expenseTitle.value;
    let value = parseInt(expenseValue.value , 10);

    expenseArray.push([str , value]);
}


function calculateTotal(){
    let value = parseInt(expenseValue.value , 10);
    storeArray();
    totalValue += value;
}

function showTotalAmount(){
    amount.innerText = `₹ ${totalValue}`;
    show.style.display = "block";
}

function showExpenses(){
    expenseArray.forEach((arr) => {
        const ele = document.createElement('div');
        ele.innerText = `${arr[0]} : ${arr[1]}`;
        expenseBox.appendChild(ele);
        ele.style.marginTop = "8px";
        ele.style.backgroundColor = "orange";
    })

    expenseBox.style.display = "block";
}


calculateButton.addEventListener('click' , () => {
    calculateTotal();
    showTotalAmount();
    expenseTitle.value = "";
    expenseValue.value = "";
});

showExpensesButton.addEventListener('click' , () => {
    showTotalAmount();
    showExpenses();
    expenseTitle.value = "";
    expenseValue.value = "";
});

