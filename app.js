import { db, ref, set, onValue } from "./firebase.js";

const products = [
"Mounjaro KwikPen 2.5mg",
"Mounjaro KwikPen 5mg",
"Mounjaro KwikPen 7.5mg",
"Mounjaro KwikPen 10mg",
"Mounjaro KwikPen 12.5mg",
"Mounjaro KwikPen 15mg"
];

const tableBody = document.getElementById("tableBody");

function createRow(product, data = {}) {

const row = document.createElement("tr");

row.innerHTML = `
<td>${product}</td>
<td><input value="${data.list || ''}"></td>
<td><input value="${data.discount || ''}"></td>
<td><input value="${data.input || ''}" class="inputPrice"></td>
<td class="final"></td>
<td><input value="${data.totalProfit || ''}"></td>
<td><input value="${data.healistic || ''}"></td>
<td><input value="${data.pharmacy || ''}"></td>
<td class="pharmacyProfit"></td>
`;

tableBody.appendChild(row);
}

function calculate() {

document.querySelectorAll("tr").forEach(row => {

const input = parseFloat(row.querySelector(".inputPrice")?.value || 0);
const final = input * 1.1;

if(row.querySelector(".final"))
row.querySelector(".final").textContent = final.toFixed(2);

});
}

window.saveData = function () {

const rows = document.querySelectorAll("#pricingTable tbody tr");

let data = [];

rows.forEach(row => {
const inputs = row.querySelectorAll("input");

data.push({
product: row.cells[0].innerText,
list: inputs[0].value,
discount: inputs[1].value,
input: inputs[2].value,
totalProfit: inputs[3].value,
healistic: inputs[4].value,
pharmacy: inputs[5].value
});
});

set(ref(db, "pricing"), data);
alert("Saved to cloud");
}

function loadData() {

onValue(ref(db, "pricing"), snapshot => {

tableBody.innerHTML = "";

const data = snapshot.val();

if(data){
data.forEach(item => createRow(item.product, item));
}else{
products.forEach(p => createRow(p));
}

calculate();
});
}

loadData();

document.addEventListener("input", calculate);
