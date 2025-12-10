const searchInput = document.getElementById("search");
const clearSearch = document.getElementById("clear-search");
const categoryChips = document.getElementById("category-chips");
const categorySections = document.getElementById("category-sections");
const searchResults = document.getElementById("search-results");

let allProducts = [];

// Public mapping of the search filter behavior for debugging or UI helpers.
window.searchFilterMap = {
  fields: ["name", "brand", "category"],
  description:
    "Search matches substrings in name, brand, and category (case-insensitive) and shows results instantly as you type.",
};

function cardTemplate(p) {
  const avail = p.stock > 0;
  return `
    <div class="card">
      <img src="${p.image || "https://via.placeholder.com/200"}" alt="${
    p.name
  }" style="width:100%;height:160px;object-fit:cover;border-radius:10px;">
      <h4>${p.name}</h4>
      <div>₹${p.price}</div>
      <div class="status ${avail ? "available" : "unavailable"}">${
    avail ? "Available" : "Unavailable"
  }</div>
      <button class="btn ghost" ${!avail ? "disabled" : ""} data-id="${
    p._id
  }">View</button>
    </div>
  `;
}

function renderSections(products) {
  const byCat = products.reduce((acc, p) => {
    acc[p.category] = acc[p.category] || [];
    acc[p.category].push(p);
    return acc;
  }, {});
  categorySections.innerHTML = "";
  Object.entries(byCat).forEach(([category, items]) => {
    const section = document.createElement("div");
    section.className = "section";
    const topSix = items.slice(0, 6);
    section.innerHTML = `
      <div class="section-head"><h4>${category}</h4></div>
      <div class="carousel">
        ${topSix.map(cardTemplate).join("")}
      </div>
    `;
    section.querySelectorAll("button[data-id]").forEach((btn) => {
      btn.onclick = () =>
        (window.location.href = `product.html?id=${btn.dataset.id}`);
    });
    categorySections.appendChild(section);
  });
}

function renderChips(products) {
  const cats = [...new Set(products.map((p) => p.category))].sort();
  categoryChips.innerHTML = "";
  cats.forEach((cat) => {
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.textContent = cat;
    chip.onclick = () => filterByCategory(cat, chip);
    categoryChips.appendChild(chip);
  });
}

function filterByCategory(cat, chipEl) {
  document
    .querySelectorAll(".chip")
    .forEach((c) => c.classList.remove("active"));
  chipEl?.classList.add("active");
  const filtered = allProducts.filter((p) => p.category === cat);
  renderSections(filtered);
  searchResults.classList.add("hidden");
}

function renderSearch(list) {
  searchResults.classList.remove("hidden");
  categorySections.classList.add("hidden");

  if (!list.length) {
    searchResults.innerHTML = "<p>No products found.</p>";
    return;
  }

  searchResults.innerHTML = list.map(cardTemplate).join("");

  searchResults.querySelectorAll("button[data-id]").forEach((btn) => {
    btn.onclick = () =>
      (window.location.href = `product.html?id=${btn.dataset.id}`);
  });
}

async function init() {
  try {
    allProducts = await hdApi.api("/products");
    renderChips(allProducts);
    renderSections(allProducts);
  } catch (err) {
    allProducts = [];
    if (window.showToast)
      window.showToast(
        "Could not load products. Ensure backend is running.",
        "error"
      );
    categorySections.innerHTML =
      '<div class="section"><p style="color:var(--muted)">Products currently unavailable — start the backend (run `npm run dev`).</p></div>';
    categoryChips.innerHTML = "";
    console.error("Failed to load products:", err);
  }
}

// Instant search: show results as the user types (no need to click search)
searchInput?.addEventListener("input", (e) => {
  const term = e.target.value.trim().toLowerCase();

  if (!term) {
    // Restore normal view
    searchResults.classList.add("hidden");
    categorySections.classList.remove("hidden");
    return;
  }

  const list = allProducts.filter((p) => {
    const name = (p.name || "").toLowerCase();
    const brand = (p.brand || "").toLowerCase();
    const category = (p.category || "").toLowerCase();
    return (
      name.includes(term) || brand.includes(term) || category.includes(term)
    );
  });

  renderSearch(list);
});

clearSearch?.addEventListener("click", () => {
  searchInput.value = "";
  searchResults.classList.add("hidden");
  categorySections.classList.remove("hidden");
});

// Note: debounce removed to show results instantly as user types.

init().catch((err) => {
  if (window.showToast) window.showToast(err.message, "error");
  else console.error(err);
});
