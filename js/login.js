document.getElementById("login-btn").addEventListener("click", function () {

  let contactNumber = document.getElementById("input-number").value.trim();
  const pin = document.getElementById("input-pin").value.trim();

  // Remove spaces
  contactNumber = contactNumber.replace(/\s+/g, "");

  let fullNumber = "";

  // Case 1: Already international
  if (contactNumber.startsWith("+880")) {
    fullNumber = contactNumber;
  }

  // Case 2: 11 digit with leading 0
  else if (contactNumber.length === 11 && contactNumber.startsWith("0")) {
    fullNumber = "+880" + contactNumber.slice(1);
  }

  // Case 3: 10 digit local
  else if (contactNumber.length === 10) {
    fullNumber = "+880" + contactNumber;
  }

  else {
    alert("Invalid phone number format");
    return;
  }

  // Demo Login Check
  if (fullNumber === "+8801869572025" && pin === "1234") {
    alert("Login successful!");

    // Redirect to Home Page
    window.location.assign("home.html");

  } else {
    alert("Invalid contact number or PIN.");
    return;
  }

});
