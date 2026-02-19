document.getElementById("add-btn").addEventListener("click", function () {

  const amount = parseFloat(getValueFromInput("add-amount"));
  const pin = getValueFromInput("add-pin");

  if (pin !== "1234") {
    alert("Invalid PIN");
    return;
  }

  let balance = getStoredBalance();

  if (isNaN(amount) || amount <= 0) {
    alert("Invalid amount");
    return;
  }

  balance += amount;
  setStoredBalance(balance);

  addTransaction("Add Money", amount);

  alert("Money Added Successfully");
});
