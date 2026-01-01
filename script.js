let cartCount = 0;
let cartItems = [];

function addToCart() {
  cartCount++;
  cartItems.push("Product " + cartCount);

  document.getElementById("cartCount").innerText = cartCount;
  updateCartUI();
  closeModal();
}

function updateCartUI() {
  const cartList = document.getElementById("cartItems");
  const emptyText = document.getElementById("emptyCart");

  cartList.innerHTML = "";

  if (cartItems.length === 0) {
    emptyText.style.display = "block";
    return;
  }

  emptyText.style.display = "none";

  cartItems.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item;
    cartList.appendChild(li);
  });
}

function toggleCart() {
  const dropdown = document.getElementById("cartDropdown");
  dropdown.style.display =
    dropdown.style.display === "block" ? "none" : "block";
}

function openModal(img, title, price, desc) {
  document.getElementById('modalImg').src = img;
  document.getElementById('modalTitle').innerText = title;
  document.getElementById('modalPrice').innerText = price;
  document.getElementById('modalDesc').innerText = desc;
  document.getElementById('productModal').style.display = 'block';
}

function closeModal() {
  document.getElementById('productModal').style.display = 'none';
}

function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('active');
}
