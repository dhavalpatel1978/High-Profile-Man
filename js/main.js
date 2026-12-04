/*
  HIGH PROFILE MAN — site functionality
  Change the WhatsApp number and UPI ID below before publishing.
  Use country code with no +, spaces, or dashes for the WhatsApp number.
*/
const STORE_CONFIG = {
  whatsappNumber: "919999999999", // Replace with your business WhatsApp number
  upiId: "yourupi@bank", // Replace with your real UPI ID
  shippingNote: "Free standard shipping across India on all prepaid orders."
};

const CART_KEY = "highProfileManCart";

const money = (amount) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
}).format(amount);

const getProduct = (id) => PRODUCTS.find((product) => product.id === Number(id));

function getCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((item) => getProduct(item.id) && item.quantity > 0) : [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function cartTotal(cart = getCart()) {
  return cart.reduce((total, item) => total + (getProduct(item.id).price * item.quantity), 0);
}

function updateCartCount() {
  const count = getCart().reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach((element) => {
    element.textContent = count;
    element.hidden = count === 0;
  });
}

function addToCart(productId) {
  const cart = getCart();
  const found = cart.find((item) => item.id === Number(productId));
  if (found) found.quantity += 1;
  else cart.push({ id: Number(productId), quantity: 1 });
  saveCart(cart);
  showToast("Added to your profile.");
}

function changeQuantity(productId, nextQuantity) {
  const cart = getCart().map((item) => item.id === Number(productId)
    ? { ...item, quantity: Math.max(0, nextQuantity) }
    : item
  ).filter((item) => item.quantity > 0);
  saveCart(cart);
  renderCart();
}

function removeFromCart(productId) {
  saveCart(getCart().filter((item) => item.id !== Number(productId)));
  renderCart();
  showToast("Removed from your profile.");
}

function productCard(product) {
  return `
    <article class="product-card reveal">
      <a class="product-image-link" href="product.html?id=${product.id}" aria-label="View ${product.name}">
        <span class="product-badge">${product.badge}</span>
        <img src="${product.image}" alt="${product.imageAlt}" width="480" height="480">
      </a>
      <div class="product-card-copy">
        <p class="eyebrow">${product.category} · ${product.size}</p>
        <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <p class="product-copy">${product.shortDescription}</p>
        <div class="card-action-row">
          <strong>${money(product.price)}</strong>
          <button class="button button-small button-dark" type="button" data-add-to-cart="${product.id}" aria-label="Add ${product.name} to cart">Add</button>
        </div>
      </div>
    </article>`;
}

function renderProductGrids() {
  document.querySelectorAll("[data-product-grid]").forEach((grid) => {
    const limit = Number(grid.dataset.limit) || PRODUCTS.length;
    grid.innerHTML = PRODUCTS.slice(0, limit).map(productCard).join("");
  });
}

function setupProductFilters() {
  const buttons = document.querySelectorAll("[data-filter]");
  const grid = document.querySelector("[data-shop-grid]");
  if (!buttons.length || !grid) return;

  buttons.forEach((button) => button.addEventListener("click", () => {
    buttons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    const filter = button.dataset.filter;
    const selected = filter === "All" ? PRODUCTS : PRODUCTS.filter((product) => product.category === filter);
    grid.innerHTML = selected.map(productCard).join("");
  }));
}

function setupProductPage() {
  const mount = document.querySelector("[data-product-detail]");
  if (!mount) return;
  const productId = new URLSearchParams(window.location.search).get("id");
  const product = getProduct(productId) || PRODUCTS[0];

  document.title = `${product.name} | HIGH PROFILE MAN`;
  setMetaContent("meta[name='description']", product.shortDescription);
  setMetaContent("meta[property='og:title']", `${product.name} | HIGH PROFILE MAN`);
  setMetaContent("meta[property='og:description']", product.shortDescription);
  setMetaContent("meta[property='og:image']", product.image);

  mount.innerHTML = `
    <div class="breadcrumb"><a href="shop.html">Shop</a><span aria-hidden="true">/</span><span>${product.name}</span></div>
    <div class="product-detail-grid">
      <div class="product-detail-image-wrap">
        <span class="product-badge">${product.badge}</span>
        <img src="${product.image}" alt="${product.imageAlt}" width="760" height="760">
      </div>
      <div class="product-detail-copy">
        <p class="eyebrow">${product.category} · ${product.size}</p>
        <h1>${product.name}</h1>
        <p class="product-price">${money(product.price)}</p>
        <p class="lead">${product.description}</p>
        <ul class="benefit-list">${product.benefits.map((benefit) => `<li>${benefit}</li>`).join("")}</ul>
        <button class="button button-primary button-wide" type="button" data-add-to-cart="${product.id}">Add to cart — ${money(product.price)}</button>
        <p class="shipping-line">✦ ${STORE_CONFIG.shippingNote}</p>
        <details open><summary>Hero ingredients</summary><p>${product.ingredients}</p></details>
        <details><summary>How to use</summary><p>${product.howToUse}</p></details>
      </div>
    </div>`;
}

function setMetaContent(selector, content) {
  const tag = document.querySelector(selector);
  if (tag) tag.setAttribute("content", content);
}

function cartItem(product, quantity) {
  return `
    <article class="cart-item">
      <img src="${product.image}" alt="${product.imageAlt}" width="120" height="120">
      <div class="cart-item-copy">
        <p class="eyebrow">${product.category} · ${product.size}</p>
        <h3>${product.name}</h3>
        <p class="cart-item-price">${money(product.price)}</p>
        <div class="quantity-row" aria-label="Quantity controls for ${product.name}">
          <button type="button" data-quantity="decrease" data-product-id="${product.id}" aria-label="Decrease quantity">−</button>
          <span aria-live="polite">${quantity}</span>
          <button type="button" data-quantity="increase" data-product-id="${product.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="cart-item-side">
        <strong>${money(product.price * quantity)}</strong>
        <button class="text-button" type="button" data-remove="${product.id}">Remove</button>
      </div>
    </article>`;
}

function checkoutMarkup(cart) {
  const total = cartTotal(cart);
  return `
    <div class="cart-layout">
      <section class="cart-items-panel" aria-label="Items in your cart">
        <p class="eyebrow">Your routine</p>
        <h1>Ready when you are.</h1>
        <div class="cart-items">${cart.map((item) => cartItem(getProduct(item.id), item.quantity)).join("")}</div>
      </section>
      <aside class="checkout-card">
        <p class="eyebrow">Checkout</p>
        <h2>Complete on WhatsApp</h2>
        <div class="order-total"><span>Order total</span><strong>${money(total)}</strong></div>
        <p class="muted">Share your delivery details below. We will open WhatsApp with your complete order.</p>
        <form id="checkout-form" class="checkout-form">
          <label>Full name<input name="name" autocomplete="name" required placeholder="Your full name"></label>
          <label>Phone number<input name="phone" autocomplete="tel" inputmode="tel" required placeholder="10-digit mobile number" pattern="[0-9+ -]{10,15}"></label>
          <label>Delivery address<textarea name="address" autocomplete="street-address" required placeholder="House / flat, street, area, city, PIN code"></textarea></label>
          <button class="button button-primary button-wide" type="submit">Place order on WhatsApp</button>
        </form>
        <div class="upi-box">
          <div>
            <p class="eyebrow">Pay by UPI</p>
            <p>UPI ID: <strong>${STORE_CONFIG.upiId}</strong></p>
            <small>Replace this placeholder with your real UPI ID before launch.</small>
          </div>
          <img src="images/upi-qr-placeholder.svg" alt="Placeholder QR code for UPI payment" width="96" height="96">
        </div>
      </aside>
    </div>`;
}

function renderCart() {
  const mount = document.querySelector("[data-cart-page]");
  if (!mount) return;
  const cart = getCart();
  mount.innerHTML = cart.length ? checkoutMarkup(cart) : `
    <section class="empty-cart center-copy">
      <p class="eyebrow">Your routine is waiting</p>
      <h1>Your cart is empty.</h1>
      <p>Start with one essential, then build a routine that works as hard as you do.</p>
      <a class="button button-primary" href="shop.html">Shop products</a>
    </section>`;
}

function placeWhatsAppOrder(form) {
  const cart = getCart();
  if (!cart.length) return;
  const details = new FormData(form);
  const orderLines = cart.map((item) => {
    const product = getProduct(item.id);
    return `• ${product.name} × ${item.quantity} — ${money(product.price * item.quantity)}`;
  }).join("\n");
  const message = `Hello HIGH PROFILE MAN, I would like to place an order.\n\n*Order*\n${orderLines}\n\n*Total: ${money(cartTotal(cart))}*\n\n*Customer details*\nName: ${details.get("name")}\nPhone: ${details.get("phone")}\nAddress: ${details.get("address")}\n\nI would like to pay via UPI/payment link.`;
  window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

function setupForms() {
  document.addEventListener("submit", (event) => {
    if (event.target.matches("#checkout-form")) {
      event.preventDefault();
      if (event.target.reportValidity()) placeWhatsAppOrder(event.target);
    }
    if (event.target.matches("[data-contact-form]")) {
      event.preventDefault();
      if (!event.target.reportValidity()) return;
      const formData = new FormData(event.target);
      const message = `Hello HIGH PROFILE MAN,\n\nName: ${formData.get("name")}\nPhone: ${formData.get("phone")}\nMessage: ${formData.get("message")}`;
      window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    }
    if (event.target.matches("[data-newsletter-form]")) {
      event.preventDefault();
      const status = event.target.querySelector("[data-form-status]");
      if (status) status.textContent = "Thanks — you are on the list.";
      event.target.reset();
    }
  });
}

function setupCartInteractions() {
  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-to-cart]");
    if (addButton) addToCart(addButton.dataset.addToCart);

    const quantityButton = event.target.closest("[data-quantity]");
    if (quantityButton) {
      const item = getCart().find((cartItem) => cartItem.id === Number(quantityButton.dataset.productId));
      if (item) changeQuantity(item.id, item.quantity + (quantityButton.dataset.quantity === "increase" ? 1 : -1));
    }

    const removeButton = event.target.closest("[data-remove]");
    if (removeButton) removeFromCart(removeButton.dataset.remove);
  });
}

function setupMenu() {
  const button = document.querySelector("[data-menu-button]");
  const nav = document.querySelector("[data-main-nav]");
  if (!button || !nav) return;
  button.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => nav.classList.remove("is-open")));
}

// Keeps every WhatsApp link tied to the one phone number in STORE_CONFIG.
function setupWhatsAppLinks() {
  document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
    const message = link.dataset.chatMessage || "Hello HIGH PROFILE MAN, I have a question.";
    link.href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  });
}

function showToast(message) {
  let toast = document.querySelector("[data-toast]");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.dataset.toast = "";
    toast.setAttribute("role", "status");
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function injectSharedLayout() {
  const page = document.body.dataset.page || "";
  const active = (name) => page === name ? "aria-current=\"page\"" : "";
  const header = document.querySelector("[data-site-header]");
  const footer = document.querySelector("[data-site-footer]");
  if (header) header.innerHTML = `
    <a class="skip-link" href="#main-content">Skip to content</a>
    <div class="announcement">Free shipping on prepaid orders across India <span>✦</span> Built for your everyday profile</div>
    <header class="site-header"><div class="container nav-shell">
      <a class="brand" href="index.html" aria-label="HIGH PROFILE MAN home"><img src="images/high-profile-man-logo.png" alt="HIGH PROFILE MAN — Groom well. Live bold." width="660" height="396"></a>
      <button class="menu-button" type="button" data-menu-button aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
      <nav class="main-nav" data-main-nav aria-label="Primary navigation">
        <a href="index.html" ${active("home")}>Home</a><a href="shop.html" ${active("shop")}>Shop</a><a href="about.html" ${active("about")}>Our story</a><a href="contact.html" ${active("contact")}>Contact</a>
      </nav>
      <a class="cart-link" href="cart.html" ${active("cart")} aria-label="View cart">Bag <span data-cart-count hidden>0</span></a>
    </div></header>`;
  if (footer) footer.innerHTML = `
    <footer class="site-footer"><div class="container footer-grid">
      <div><a class="brand brand-footer" href="index.html"><img src="images/high-profile-man-logo.png" alt="HIGH PROFILE MAN — Groom well. Live bold." width="660" height="396"></a><p>Elevated daily skincare for the man in motion.</p></div>
      <div><p class="footer-label">Explore</p><a href="shop.html">Shop essentials</a><a href="about.html">Our story</a><a href="contact.html">Contact us</a></div>
      <div><p class="footer-label">Need a hand?</p><a href="https://wa.me/${STORE_CONFIG.whatsappNumber}" target="_blank" rel="noopener">WhatsApp us</a><span>UPI & payment link accepted</span><span>Shipping across India</span></div>
    </div><div class="container footer-bottom"><span>© <span data-year></span> HIGH PROFILE MAN</span><span>Made for the everyday profile.</span></div></footer>`;
  document.querySelectorAll("[data-year]").forEach((year) => { year.textContent = new Date().getFullYear(); });
  document.body.insertAdjacentHTML("beforeend", `<a class="whatsapp-float" href="https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent("Hello HIGH PROFILE MAN, I have a question.")}" target="_blank" rel="noopener" aria-label="Chat with HIGH PROFILE MAN on WhatsApp"><span aria-hidden="true">◔</span><span>WhatsApp</span></a>`);
}

function revealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
}

document.addEventListener("DOMContentLoaded", () => {
  injectSharedLayout();
  renderProductGrids();
  setupProductFilters();
  setupProductPage();
  renderCart();
  setupMenu();
  setupWhatsAppLinks();
  setupCartInteractions();
  setupForms();
  updateCartCount();
  revealOnScroll();
});

