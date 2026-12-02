const balance = document.getElementById('balance');
const moneyPlus = document.getElementById('money-plus');
const moneyMinus = document.getElementById('money-minus');
const moneyKredit = document.getElementById('money-kredit');
const list = document.getElementById('list');
const form = document.getElementById('form');
const type = document.getElementById('type');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

function getTodayDate() {
  return new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function formatRupiah(angka) {
  return 'Rp ' + Math.abs(angka).toLocaleString('id-ID');
}

function addTransaction(e) {
  e.preventDefault();

  if (text.value.trim() === '' || amount.value.trim() === '' || +amount.value <= 0) {
    alert('Mohon isi keterangan dan nominal lebih dari 0.');
    return;
  }

  const transaction = {
    id: Date.now(),
    type: type.value,
    text: text.value.trim(),
    amount: +amount.value,
    date: getTodayDate()
  };

  transactions.push(transaction);
  updateLocalStorage();
  init();

  text.value = '';
  amount.value = '';
}

function addTransactionDOM(transaction) {
  const signs = { plus: '+', minus: '-', kredit: '*' };

  const item = document.createElement('li');
  item.classList.add(transaction.type);

  const info = document.createElement('div');
  info.className = 'item-info';

  const title = document.createElement('span');
  title.textContent = transaction.text;

  const date = document.createElement('small');
  date.className = 'item-date';
  date.textContent = transaction.date || 'Tanpa tanggal';

  info.append(title, date);

  const amountEl = document.createElement('span');
  amountEl.textContent = (signs[transaction.type] || '') + formatRupiah(transaction.amount);

  const btn = document.createElement('button');
  btn.className = 'delete-btn';
  btn.textContent = 'x';
  btn.addEventListener('click', () => removeTransaction(transaction.id));

  item.append(info, amountEl, btn);
  list.appendChild(item);
}

function updateValues() {
  const income = transactions
    .filter(item => item.type === 'plus')
    .reduce((total, item) => total + item.amount, 0);

  const expense = transactions
    .filter(item => item.type === 'minus')
    .reduce((total, item) => total + item.amount, 0);

  const debt = transactions
    .filter(item => item.type === 'kredit')
    .reduce((total, item) => total + item.amount, 0);

  const totalBalance = income - expense;

  balance.textContent = (totalBalance < 0 ? '-' : '') + formatRupiah(totalBalance);
  moneyPlus.textContent = `+${formatRupiah(income)}`;
  moneyMinus.textContent = `-${formatRupiah(expense)}`;
  moneyKredit.textContent = formatRupiah(debt);
}

function removeTransaction(id) {
  transactions = transactions.filter(transaction => transaction.id !== id);
  updateLocalStorage();
  init();
}

function updateLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

function init() {
  list.replaceChildren();

  if (transactions.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.textContent = 'Belum ada transaksi.';
    emptyMsg.style.color = '#71717a';
    emptyMsg.style.fontSize = '0.9rem';
    list.appendChild(emptyMsg);
  } else {
    transactions.forEach(addTransactionDOM);
  }

  updateValues();
}

init();
form.addEventListener('submit', addTransaction);