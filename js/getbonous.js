document.getElementById("bonus-btn").addEventListener("click", function () {

  const code = getValueFromInput("bonus-code");

  if (code !== "PAYOO50") {
    alert("Invalid Coupon Code");
    return;
  }

  let balance = getStoredBalance();
  balance += 50;
  alert("Bonus Added");
  
  setStoredBalance(balance);

  addTransaction("Bonus Added", 50);

});
