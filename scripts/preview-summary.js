(() => {
  const fixture = document.querySelector(".checkout-summary");
  if (!fixture) return;
  const pro = new URLSearchParams(location.search).get("plan") === "pro";
  fixture.querySelector("h2").textContent = pro ? "Тариф «Про»" : "Тариф «Плюс»";
  fixture.querySelector(".checkout-summary-price").textContent = pro ? "349 ₽" : "149 ₽";
})();