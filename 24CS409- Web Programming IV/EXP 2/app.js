const foods = [
  { id: 1, name: "Smash Burger", category: "Burgers", price: 12.5 },
  { id: 2, name: "Margherita Pizza", category: "Pizza", price: 16 },
  { id: 3, name: "Nourish Bowl", category: "Healthy", price: 13 },
  { id: 4, name: "Crispy Chicken Burger", category: "Burgers", price: 11.5 },
];

const cart = new Map();
const menu = document.querySelector("#menu");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const total = document.querySelector("#total");

function render() {
  const term = search.value.trim().toLowerCase();
  const selected = category.value;
  const visible = foods.filter((food) =>
    (selected === "All" || food.category === selected) &&
    food.name.toLowerCase().includes(term)
  );

  menu.innerHTML = visible.map((food) => `
    <article class="food">
      <h3>${food.name}</h3>
      <p>${food.category} - $${food.price.toFixed(2)}</p>
      <button data-id="${food.id}">Add to cart</button>
    </article>
  `).join("") || "<p>No dishes found.</p>";
}

function updateCart() {
  const cartTotal = [...cart.entries()].reduce((sum, [id, quantity]) => {
    const food = foods.find((item) => item.id === id);
    return sum + food.price * quantity;
  }, 0);
  total.textContent = `Cart total: $${cartTotal.toFixed(2)}`;
}

menu.addEventListener("click", (event) => {
  if (!event.target.matches("button[data-id]")) return;
  const id = Number(event.target.dataset.id);
  cart.set(id, (cart.get(id) || 0) + 1);
  updateCart();
});

search.addEventListener("input", render);
category.addEventListener("change", render);
render();
