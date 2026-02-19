document.getElementById("send-btn").addEventListener("click", function () {

  const amount = parseFloat(getValueFromInput("send-amount"));
  const pin = getValueFromInput("send-pin");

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

  addTransaction("Send Money", amount);

  alert("Money Sent");
});
