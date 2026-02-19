document.getElementById("cashout-btn").addEventListener("click", function () {

  const agentNumber = getValueFromInput("agent-number");
  const cashoutAmount = getValueFromInput("cashout-amount");
  const cashoutPin = getValueFromInput("cashout-pin");

  const balance = parseFloat(getInnerText("balance-amount"));

  // 1️⃣ Check all fields filled
  if (agentNumber === "" || cashoutAmount === "" || cashoutPin === "") {
    alert("Please fill in all fields.");
    return;
  }

  // 2️⃣ Convert amount to number
  const amount = parseFloat(cashoutAmount);

  if (isNaN(amount) || amount <= 0) {
    alert("Please enter a valid cash out amount.");
    return;
  }

  // 3️⃣ Validate agent number and PIN
  if (agentNumber !== "01943194144" || cashoutPin !== "1234") {
    alert("Invalid Agent Number or PIN.");
    return;
  }

  // 4️⃣ Check balance
  const newBalance = balance - amount;
  if (newBalance < 0) {
    alert("Insufficient balance for cash out.");
    return;
  }

  // 5️⃣ Success
  document.getElementById("balance-amount").innerText = newBalance.toFixed(2);
  alert("Cash out successful!");
});