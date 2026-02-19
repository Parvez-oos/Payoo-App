document.getElementById("paybill-btn").addEventListener("click", function () {

  const amount = parseFloat(getValueFromInput("bill-amount"));
  const pin = getValueFromInput("bill-pin");

  if (pin !== "1234") {
    alert("Invalid PIN");
    return;
  }

  let balance = getStoredBalance();

  if (amount > balance) {
    alert("Insufficient Balance");
    return;
  }

  balance -= amount;
  setStoredBalance(balance);

  addTransaction("Bill Paid", amount);

  alert("Bill Paid Successfully");
});
