function addTransaction(type, amount) {

  const container = document.getElementById("transaction-list");

  const div = document.createElement("div");
  div.className = "flex justify-between items-center bg-base-200 p-4 rounded-xl";

  div.innerHTML = `
    <div>
      <h3 class="font-bold">${type}</h3>
      <p class="text-sm text-neutral/50">${new Date().toLocaleString()}</p>
    </div>
    <span class="font-bold text-red-500">৳ ${amount}</span>
  `;

  container.prepend(div);
}
