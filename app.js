const categories = [
  "KAOS DISTRO ORIGINAL - 28s",
  "KAOS DISTRO ORIGINAL - 30s",
  "ORI KOMBINASI (SPECIAL 28s)",
  "HOODIE KOMBINASI DEWASA",
  "HOODIE DEWASA DTF BASIC",
  "SUPER REDAM OVERSIZE FIT",
  "SUPER REDAM BOXY FIT",
  "KAOS DISTRO SALUR 24s",
  "KEMEJA DEWASA PENDEK",
  "KEMEJA DEWASA PANJANG",
  "CELANA BROADSHORT CARGO",
  "JERSEY",
  "ATASAN WANITA 7/8",
  "CELANA EMBOSS",
  "KAOS ANAK DTF",
  "MUKENA ANAK",
  "KAOS POLOS - Lengan Panjang (24s & 30s)",
  "KULOT JUMBO",
  "CELANA JOGGER SKENA",
  "CELANA BROADSHORT BASIC",
  "ATASAN RAJUT SPESIAL",
  "ATASAN WANITA",
  "PIYAMA ANAK",
  "CELANA LOTTO RESETLING",
  "KAOS POLOS - Lengan Pendek (24s & 30s)"
];

const products = Array.from({ length: 10 }, (_, index) => ({
  id: `kaos-distro-28s-${index + 1}`,
  name: `Kaos Distro Original - 28s #${index + 1}`,
  category: categories[0],
  image: `assets/products/produk${String(index + 1).padStart(2, "0")}.webp`,
  description: "Detail ukuran, harga, dan ketersediaan dapat dikonfirmasi kepada admin."
}));

const favoriteKey = "zxco-store-favorites-v1";
let favorites = readFavorites();
let selectedCategory = "";
let currentPage = "katalog";
let toastTimer;

const $ = (selector) => document.querySelector(selector);
const drawer = $("#drawer");
const collectionList = $("#collectionList");
const categorySearch = $("#categorySearch");

function readFavorites() {
  try {
    const value = JSON.parse(localStorage.getItem(favoriteKey) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(favoriteKey, JSON.stringify(favorites));
  } catch {
    showToast("Penyimpanan favorit tidak tersedia di browser ini.");
  }
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function openDrawer() {
  document.body.classList.add("drawer-open");
  drawer.setAttribute("aria-hidden", "false");
  $("#openDrawer").setAttribute("aria-expanded", "true");
}

function closeDrawer() {
  document.body.classList.remove("drawer-open");
  drawer.setAttribute("aria-hidden", "true");
  $("#openDrawer").setAttribute("aria-expanded", "false");
}

function renderCategories(query = "") {
  const normalized = query.trim().toLocaleLowerCase("id");
  const filtered = categories.filter((name) => name.toLocaleLowerCase("id").includes(normalized));
  $("#categoryCount").textContent = `${filtered.length} kategori`;
  collectionList.innerHTML = "";

  if (!filtered.length) {
    collectionList.innerHTML = '<div class="collection-empty">Kategori tidak ditemukan.</div>';
    return;
  }

  filtered.forEach((name) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "collection-item" + (selectedCategory === name ? " active" : "");
    button.dataset.category = name;
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H10l2 2h7.5A1.5 1.5 0 0 1 21 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/></svg>';
    const label = document.createElement("span");
    label.textContent = name;
    button.appendChild(label);
    collectionList.appendChild(button);
  });
}

function productCard(product) {
  const isFavorite = favorites.includes(product.id);
  const article = document.createElement("article");
  article.className = "product-card";
  article.innerHTML = `
    <div class="product-media">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <span class="image-fallback">FOTO PRODUK</span>
      <button class="favorite-toggle ${isFavorite ? "is-favorite" : ""}" data-favorite="${product.id}" aria-label="${isFavorite ? "Hapus dari favorit" : "Tambah ke favorit"}" aria-pressed="${isFavorite}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.8 2.8Z"/></svg>
      </button>
    </div>
    <div class="product-meta"><span class="product-number">PRODUK ${String(products.indexOf(product) + 1).padStart(2, "0")}</span><span class="product-badge">Katalog</span></div>
    <h2 class="product-name"></h2>
    <p class="product-description"></p>`;
  article.querySelector(".product-name").textContent = product.name;
  article.querySelector(".product-description").textContent = product.description;
  const img = article.querySelector("img");
  img.addEventListener("error", () => article.querySelector(".product-media").classList.add("no-image"), { once: true });
  return article;
}

function renderCatalog() {
  const shown = selectedCategory ? products.filter((item) => item.category === selectedCategory) : products;
  const grid = $("#productGrid");
  grid.innerHTML = "";
  shown.forEach((item) => grid.appendChild(productCard(item)));
  $("#emptyState").hidden = shown.length > 0;
  $("#activeFilter").hidden = !selectedCategory;
  $("#activeFilterName").textContent = selectedCategory;
  $("#pageTitle").textContent = selectedCategory || "Katalog Gudang";
}

function renderFavorites() {
  const chosen = products.filter((item) => favorites.includes(item.id));
  const grid = $("#favoriteGrid");
  grid.innerHTML = "";
  chosen.forEach((item) => grid.appendChild(productCard(item)));
  $("#favoriteEmpty").hidden = chosen.length > 0;
}

function setPage(page) {
  currentPage = page;
  document.querySelectorAll(".page-view").forEach((section) => section.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.page === page));
  if (page === "favorit") {
    $("#favoritesPage").classList.add("active");
    renderFavorites();
  } else if (page === "testimoni") {
    $("#testimoniPage").classList.add("active");
  } else {
    $("#catalogPage").classList.add("active");
    renderCatalog();
  }
  closeDrawer();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function chooseCategory(name) {
  selectedCategory = selectedCategory === name ? "" : name;
  renderCategories(categorySearch.value);
  setPage("katalog");
  if (selectedCategory && !products.some((item) => item.category === selectedCategory)) {
    showToast("Produk untuk kategori ini belum tersedia.");
  }
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((item) => item !== id);
    showToast("Produk dihapus dari favorit.");
  } else {
    favorites.push(id);
    showToast("Produk ditambahkan ke favorit.");
  }
  saveFavorites();
  if (currentPage === "favorit") renderFavorites();
  else renderCatalog();
}

$("#openDrawer").addEventListener("click", openDrawer);
$("#closeDrawer").addEventListener("click", closeDrawer);
$("#scrim").addEventListener("click", closeDrawer);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeDrawer();
});
document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => setPage(button.dataset.page));
});
categorySearch.addEventListener("input", () => renderCategories(categorySearch.value));
collectionList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (button) chooseCategory(button.dataset.category);
});
document.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) toggleFavorite(favoriteButton.dataset.favorite);
});
$("#headerFavorites").addEventListener("click", () => setPage("favorit"));
$("#refreshCatalog").addEventListener("click", () => {
  selectedCategory = "";
  categorySearch.value = "";
  renderCategories();
  setPage("katalog");
  showToast("Katalog diperbarui.");
});
$("#clearFilter").addEventListener("click", () => {
  selectedCategory = "";
  renderCategories(categorySearch.value);
  renderCatalog();
});
$("#showAllProducts").addEventListener("click", () => {
  selectedCategory = "";
  renderCategories();
  renderCatalog();
});
$("#browseCatalog").addEventListener("click", () => setPage("katalog"));

renderCategories();
renderCatalog();
