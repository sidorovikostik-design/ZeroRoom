function addToCart(name, price) {
  let list = localStorage.getItem("list") || "";
  let total = Number(localStorage.getItem("total"));

  localStorage.setItem("list", list + "<p>" + name + " - " + price + " ₸</p>");
  localStorage.setItem("total", total + price);

  alert("Добавлено: " + name);
}

function showCart() {
  document.getElementById("list").innerHTML = localStorage.getItem("list") || "Корзина пуста";
  document.getElementById("total").innerHTML = localStorage.getItem("total") || 0;
}

function clearCart() {
  localStorage.clear();
  showCart();
}
