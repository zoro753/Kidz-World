(function () {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  const cartCountEl = document.getElementById("cart-count");
  const toast = document.getElementById("toast");
  const yearEl = document.getElementById("year");

  const filtersForm = document.getElementById("product-filters");
  const productsGrid = document.getElementById("products-grid");
  const productsMeta = document.getElementById("products-meta");
  const productsEmpty = document.getElementById("products-empty");
  const categorySelect = document.getElementById("filter-category");
  const ageSelect = document.getElementById("filter-age");
  const priceRange = document.getElementById("filter-price");
  const priceValue = document.getElementById("filter-price-value");
  const sortSelect = document.getElementById("filter-sort");
  const searchInput = document.getElementById("filter-search");

  const navCartBtn = document.querySelector('[data-action="toggle-cart"]');
  const cartOverlay = document.getElementById("cart-overlay");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartList = document.getElementById("cart-items");
  const cartEmpty = document.getElementById("cart-empty");
  const cartTotal = document.getElementById("cart-total");
  const cartCloseBtn = document.querySelector('[data-action="close-cart"]');
  const checkoutBtn = document.querySelector('[data-action="checkout"]');

  const contactForm = document.getElementById("contact-form");
  const contactSuccess = document.getElementById("contact-success");

  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  const products = [
    {
      id: "blocks-set",
      name: "Building Blocks Set",
      price: 19.99,
      image:
        "https://images.unsplash.com/photo-1604881991720-f91add269bed?q=80&w=1200&auto=format&fit=crop",
      alt: "Colorful building blocks arranged on a table",
      category: "STEM & Learning",
      age: "3-5 years",
      rating: 4.8,
      reviews: 128,
      inventory: 12,
      tags: ["blocks", "creative", "learning"],
    },
    {
      id: "plush-teddy",
      name: "Plush Teddy",
      price: 14.49,
      image:
        "https://images.unsplash.com/photo-1596464716121-f8c3b0f4d9bd?q=80&w=1200&auto=format&fit=crop",
      alt: "Soft plush teddy bear sitting on a chair",
      category: "Stuffed Friends",
      age: "3-7 years",
      rating: 4.7,
      reviews: 212,
      inventory: 18,
      tags: ["comfort", "plush", "gift"],
    },
    {
      id: "story-book",
      name: "Story Book",
      price: 9.99,
      image:
        "https://images.unsplash.com/photo-1544717302-de2939b7ef71?q=80&w=1200&auto=format&fit=crop",
      alt: "Children's story book opened on a desk",
      category: "Books",
      age: "5-8 years",
      rating: 4.9,
      reviews: 346,
      inventory: 25,
      tags: ["reading", "literacy", "bedtime"],
    },
    {
      id: "puzzle-100",
      name: "Puzzle 100 Pieces",
      price: 12.49,
      image:
        "https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=1200&auto=format&fit=crop",
      alt: "Colorful kid's puzzle pieces on a table",
      category: "Games & Puzzles",
      age: "6-10 years",
      rating: 4.5,
      reviews: 93,
      inventory: 5,
      tags: ["puzzle", "logic", "family"],
    },
    {
      id: "buddy-robot",
      name: "Buddy Robot",
      price: 29.99,
      image:
        "https://images.unsplash.com/photo-1495557147377-13987c1ea77a?q=80&w=1200&auto=format&fit=crop",
      alt: "Toy robot standing on a desk",
      category: "STEM & Learning",
      age: "7-10 years",
      rating: 4.6,
      reviews: 154,
      inventory: 7,
      tags: ["robot", "coding", "stem"],
    },
    {
      id: "art-craft",
      name: "Art & Craft Kit",
      price: 16.99,
      image:
        "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?q=80&w=1200&auto=format&fit=crop",
      alt: "Kids art and craft supplies on a table",
      category: "Arts & Crafts",
      age: "6-9 years",
      rating: 4.8,
      reviews: 178,
      inventory: 9,
      tags: ["craft", "paint", "creative"],
    },
    {
      id: "kids-headphones",
      name: "Kids Headphones",
      price: 24.99,
      image:
        "https://images.unsplash.com/photo-1596464789961-5b6fc1eebc9d?q=80&w=1200&auto=format&fit=crop",
      alt: "Colorful kids headphones on a blue background",
      category: "Tech & Audio",
      age: "6-12 years",
      rating: 4.4,
      reviews: 201,
      inventory: 0,
      tags: ["music", "audio", "travel"],
    },
    {
      id: "zoom-car",
      name: "Zoom Car",
      price: 8.99,
      image:
        "https://images.unsplash.com/photo-1520975661595-6453be3f7070?q=80&w=1200&auto=format&fit=crop",
      alt: "Red toy car on a yellow background",
      category: "Vehicles",
      age: "4-7 years",
      rating: 4.3,
      reviews: 88,
      inventory: 20,
      tags: ["car", "travel", "racing"],
    },
    {
      id: "outdoor-explorer",
      name: "Outdoor Explorer Kit",
      price: 21.99,
      image:
        "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1200&auto=format&fit=crop",
      alt: "Child exploring nature with binoculars",
      category: "Outdoor Play",
      age: "6-10 years",
      rating: 4.7,
      reviews: 67,
      inventory: 3,
      tags: ["outdoor", "science", "nature"],
    },
  ];

  products.forEach((product) => {
    product.searchText = [
      product.name,
      product.category,
      product.age,
      (product.tags || []).join(" "),
    ]
      .join(" ")
      .toLowerCase();
  });

  const productMap = new Map(
    products.map((product) => [product.id, product])
  );
  const maxProductPrice = Math.ceil(
    Math.max(...products.map((product) => product.price))
  );
  const cartStorageKey = "kidzworld-cart-v1";
  const raf =
    typeof window.requestAnimationFrame === "function"
      ? window.requestAnimationFrame.bind(window)
      : (cb) => window.setTimeout(cb, 16);

  const filters = {
    search: "",
    category: "all",
    age: "all",
    maxPrice: maxProductPrice,
    sort: "featured",
  };

  let cart = loadCart();
  let toastTimer = 0;
  let overlayTimer = 0;
  let contactTimer = 0;
  let lastCartTotal = 0;

  setYear();
  initNav();
  initProductFilters();
  initCartControls();
  initContactForm();

  applyFilters();
  renderCart();

  function setYear() {
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function initNav() {
    if (!(navToggle && nav)) {
      return;
    }
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.addEventListener("click", (event) => {
      const interactive = event.target.closest("a, button");
      if (!interactive) {
        return;
      }
      if (nav.classList.contains("open")) {
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  function initProductFilters() {
    if (!productsGrid) {
      return;
    }

    populateSelect(categorySelect, getUniqueValues("category"));
    populateSelect(ageSelect, getUniqueValues("age"));

    if (priceRange && priceValue) {
      priceRange.max = String(maxProductPrice);
      priceRange.value = String(filters.maxPrice);
      updatePriceValue(filters.maxPrice);
    }

    if (filtersForm) {
      filtersForm.addEventListener("input", onFilterChange);
      filtersForm.addEventListener("change", onFilterChange);
      filtersForm.addEventListener("reset", onFilterReset);
    }
  }

  function initCartControls() {
    if (navCartBtn) {
      navCartBtn.addEventListener("click", () => {
        if (cartDrawer && cartDrawer.classList.contains("open")) {
          closeCart();
        } else {
          openCart();
        }
      });
    }

    if (cartCloseBtn) {
      cartCloseBtn.addEventListener("click", closeCart);
    }

    if (cartOverlay) {
      cartOverlay.addEventListener("click", closeCart);
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && cartDrawer && cartDrawer.classList.contains("open")) {
        closeCart();
      }
    });

    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", handleCheckout);
    }
  }

  function initContactForm() {
    if (!contactForm) {
      return;
    }

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const fields = Array.from(contactForm.querySelectorAll("[data-validate]"));
      const allValid = fields.map((field) => validateField(field)).every(Boolean);
      if (!allValid) {
        return;
      }
      contactForm.reset();
      if (contactSuccess) {
        contactSuccess.hidden = false;
        window.clearTimeout(contactTimer);
        contactTimer = window.setTimeout(() => {
          contactSuccess.hidden = true;
        }, 5000);
      }
      showToast("Message sent! We will reply soon.");
    });

    contactForm.addEventListener("input", (event) => {
      const field = event.target;
      if (!(field instanceof HTMLElement)) {
        return;
      }
      if (field.matches("[data-validate]")) {
        validateField(field);
      }
      if (contactSuccess && !contactSuccess.hidden) {
        contactSuccess.hidden = true;
      }
    });
  }

  function handleCheckout() {
    if (cart.length === 0) {
      showToast("Your cart is empty.");
      return;
    }
    showToast(`Checkout coming soon. Total: ${currency.format(lastCartTotal)}`);
  }

  function onFilterChange(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }
    switch (target.id) {
      case "filter-search":
        filters.search = (target.value || "").trim().toLowerCase();
        break;
      case "filter-category":
        filters.category = target.value || "all";
        break;
      case "filter-age":
        filters.age = target.value || "all";
        break;
      case "filter-price":
        filters.maxPrice = Number(target.value) || maxProductPrice;
        updatePriceValue(filters.maxPrice);
        break;
      case "filter-sort":
        filters.sort = target.value || "featured";
        break;
      default:
        return;
    }
    applyFilters();
  }

  function onFilterReset(event) {
    event.preventDefault();
    raf(() => {
      filters.search = "";
      filters.category = "all";
      filters.age = "all";
      filters.sort = "featured";
      filters.maxPrice = maxProductPrice;
      if (priceRange) {
        priceRange.value = String(maxProductPrice);
      }
      updatePriceValue(maxProductPrice);
      applyFilters();
      if (searchInput) {
        searchInput.value = "";
      }
      if (sortSelect) {
        sortSelect.value = "featured";
      }
      if (categorySelect) {
        categorySelect.value = "all";
      }
      if (ageSelect) {
        ageSelect.value = "all";
      }
    });
  }

  function applyFilters() {
    if (!productsGrid) {
      return;
    }

    const allowedPrice = Number.isFinite(filters.maxPrice)
      ? filters.maxPrice
      : maxProductPrice;

    let results = products.filter((product) => {
      if (filters.category !== "all" && product.category !== filters.category) {
        return false;
      }
      if (filters.age !== "all" && product.age !== filters.age) {
        return false;
      }
      if (product.price > allowedPrice) {
        return false;
      }
      if (filters.search && !product.searchText.includes(filters.search)) {
        return false;
      }
      return true;
    });

    results = sortProducts(results, filters.sort);

    renderProducts(results);
    updateProductsMeta(results.length);
  }

  function sortProducts(list, sortKey) {
    const items = list.slice();
    switch (sortKey) {
      case "price-asc":
        return items.sort((a, b) => a.price - b.price);
      case "price-desc":
        return items.sort((a, b) => b.price - a.price);
      case "rating-desc":
        return items.sort((a, b) => b.rating - a.rating);
      default:
        return items;
    }
  }

  function renderProducts(list) {
    if (!(productsGrid && productsEmpty)) {
      return;
    }

    productsGrid.innerHTML = "";
    if (list.length === 0) {
      productsEmpty.hidden = false;
      return;
    }

    const fragment = document.createDocumentFragment();
    list.forEach((product) => {
      fragment.appendChild(createProductCard(product));
    });
    productsGrid.appendChild(fragment);
    productsEmpty.hidden = true;
  }

  function createProductCard(product) {
    const article = document.createElement("article");
    article.className = "card";
    article.setAttribute("role", "listitem");

    const img = document.createElement("img");
    img.className = "card__img";
    img.src = product.image;
    img.alt = product.alt;
    img.loading = "lazy";
    img.width = 600;
    img.height = 600;
    article.appendChild(img);

    const body = document.createElement("div");
    body.className = "card__body";

    const title = document.createElement("h3");
    title.className = "card__title";
    title.textContent = product.name;

    const meta = document.createElement("div");
    meta.className = "card__meta";

    const rating = document.createElement("span");
    rating.className = "card__rating";
    rating.textContent = `Rated ${product.rating.toFixed(1)}/5`;

    const reviews = document.createElement("span");
    reviews.textContent = `(${product.reviews} reviews)`;

    meta.append(rating, reviews);

    const price = document.createElement("p");
    price.className = "card__price";
    price.textContent = currency.format(product.price);

    const footer = document.createElement("div");
    footer.className = "card__footer";

    const ageBadge = document.createElement("span");
    ageBadge.className = "badge";
    ageBadge.textContent = product.age;
    footer.appendChild(ageBadge);

    if (Number.isFinite(product.inventory)) {
      const stockBadge = document.createElement("span");
      stockBadge.className = `badge ${getStockBadgeClass(product.inventory)}`;
      stockBadge.textContent = getStockLabel(product.inventory);
      footer.appendChild(stockBadge);
    }

    const addBtn = document.createElement("button");
    addBtn.className = "btn btn--cart";
    addBtn.type = "button";
    addBtn.textContent = product.inventory === 0 ? "Sold out" : "Add to cart";
    addBtn.disabled = product.inventory === 0;
    addBtn.addEventListener("click", () => addToCart(product.id));
    footer.appendChild(addBtn);

    body.append(title, meta, price, footer);
    article.appendChild(body);
    return article;
  }

  function updateProductsMeta(count) {
    if (!productsMeta) {
      return;
    }
    const total = products.length;
    if (count === 0) {
      productsMeta.textContent = "No products to show yet.";
      return;
    }
    if (count === total) {
      productsMeta.textContent = `Showing all ${total} products`;
    } else {
      productsMeta.textContent = `Showing ${count} of ${total} products`;
    }
  }

  function addToCart(productId) {
    const product = productMap.get(productId);
    if (!product) {
      return;
    }
    if (product.inventory === 0) {
      showToast("This item is sold out.");
      return;
    }

    const entry = cart.find((item) => item.id === productId);
    const limit = Number.isFinite(product.inventory) && product.inventory > 0
      ? product.inventory
      : Number.POSITIVE_INFINITY;
    const currentQty = entry ? entry.qty : 0;
    if (currentQty >= limit) {
      showToast(`Only ${limit} available right now.`);
      return;
    }

    if (entry) {
      entry.qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }

    renderCart();
    showToast(`Added ${product.name} to cart.`);
  }

  function changeQuantity(productId, delta) {
    const entry = cart.find((item) => item.id === productId);
    if (!entry) {
      return;
    }
    entry.qty += delta;
    if (entry.qty <= 0) {
      cart = cart.filter((item) => item.id !== productId);
    } else {
      const product = productMap.get(productId);
      if (product && Number.isFinite(product.inventory) && product.inventory > 0 && entry.qty > product.inventory) {
        entry.qty = product.inventory;
        showToast(`Only ${product.inventory} available right now.`);
      }
    }
    renderCart();
  }

  function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    renderCart();
  }

  function renderCart() {
    if (!(cartList && cartTotal && cartEmpty)) {
      return;
    }

    cart = cart.filter((item) => productMap.has(item.id) && item.qty > 0);

    cartList.innerHTML = "";
    let total = 0;
    const fragment = document.createDocumentFragment();

    cart.forEach((item) => {
      const product = productMap.get(item.id);
      if (!product) {
        return;
      }
      const lineTotal = product.price * item.qty;
      total += lineTotal;
      fragment.appendChild(createCartItem(product, item.qty, lineTotal));
    });

    if (cart.length === 0) {
      cartEmpty.hidden = false;
      cartList.hidden = true;
    } else {
      cartEmpty.hidden = true;
      cartList.hidden = false;
      cartList.appendChild(fragment);
    }

    cartTotal.textContent = currency.format(total);
    lastCartTotal = total;
    updateCartCount();
    saveCart();
  }

  function createCartItem(product, quantity, lineTotal) {
    const item = document.createElement("li");
    item.className = "cart-item";

    const info = document.createElement("div");
    info.className = "cart-item__info";

    const name = document.createElement("p");
    name.className = "cart-item__name";
    name.textContent = product.name;

    const meta = document.createElement("p");
    meta.className = "cart-item__meta";
    meta.textContent = `${currency.format(product.price)} each`;

    info.append(name, meta);

    const actions = document.createElement("div");
    actions.className = "cart-item__actions";

    const quantityWrap = document.createElement("div");
    quantityWrap.className = "cart-item__quantity";

    const decreaseBtn = document.createElement("button");
    decreaseBtn.type = "button";
    decreaseBtn.textContent = "-";
    decreaseBtn.addEventListener("click", () => changeQuantity(product.id, -1));

    const qtyDisplay = document.createElement("span");
    qtyDisplay.textContent = String(quantity);

    const increaseBtn = document.createElement("button");
    increaseBtn.type = "button";
    increaseBtn.textContent = "+";
    increaseBtn.addEventListener("click", () => changeQuantity(product.id, 1));
    if (Number.isFinite(product.inventory) && product.inventory > 0 && quantity >= product.inventory) {
      increaseBtn.disabled = true;
    }

    quantityWrap.append(decreaseBtn, qtyDisplay, increaseBtn);

    const lineTotalEl = document.createElement("span");
    lineTotalEl.className = "cart-item__meta";
    lineTotalEl.textContent = `${currency.format(lineTotal)} total`;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "cart-item__remove";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => removeFromCart(product.id));

    actions.append(quantityWrap, lineTotalEl, removeBtn);

    item.append(info, actions);
    return item;
  }

  function openCart() {
    if (!cartDrawer) {
      return;
    }
    renderCart();
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    if (navCartBtn) {
      navCartBtn.setAttribute("aria-expanded", "true");
    }
    toggleOverlay(true);
    raf(() => focusElement(cartCloseBtn));
  }

  function closeCart() {
    if (!cartDrawer) {
      return;
    }
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    if (navCartBtn) {
      navCartBtn.setAttribute("aria-expanded", "false");
      focusElement(navCartBtn);
    }
    toggleOverlay(false);
  }

  function toggleOverlay(visible) {
    if (!cartOverlay) {
      return;
    }
    window.clearTimeout(overlayTimer);
    if (visible) {
      cartOverlay.hidden = false;
      raf(() => cartOverlay.classList.add("show"));
    } else {
      cartOverlay.classList.remove("show");
      overlayTimer = window.setTimeout(() => {
        cartOverlay.hidden = true;
      }, 200);
    }
  }

  function updateCartCount() {
    if (!cartCountEl) {
      return;
    }
    const count = cart.reduce((total, item) => total + item.qty, 0);
    cartCountEl.textContent = String(count);
  }

  function showToast(message) {
    if (!toast) {
      return;
    }
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  }

  function getStockBadgeClass(inventory) {
    if (inventory === 0) {
      return "badge--danger";
    }
    if (inventory <= 3) {
      return "badge--muted";
    }
    return "badge--success";
  }

  function getStockLabel(inventory) {
    if (inventory === 0) {
      return "Sold out";
    }
    if (inventory <= 3) {
      return "Low stock";
    }
    return "In stock";
  }

  function getUniqueValues(key) {
    return Array.from(new Set(products.map((product) => product[key]))).sort();
  }

  function populateSelect(select, values) {
    if (!select) {
      return;
    }
    Array.from(select.querySelectorAll("option")).forEach((option) => {
      if (option.value && option.value !== "all") {
        option.remove();
      }
    });
    const fragment = document.createDocumentFragment();
    values.forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      fragment.appendChild(option);
    });
    select.appendChild(fragment);
  }

  function updatePriceValue(value) {
    if (!priceValue) {
      return;
    }
    const display = Number.isFinite(value) ? value : maxProductPrice;
    priceValue.textContent = currency.format(display);
  }

  function validateField(field) {
    const type = field.dataset.validate;
    if (!type) {
      return true;
    }
    const value = (field.value || "").trim();
    let error = "";

    if (type === "name" && value.length < 2) {
      error = "Please enter your name.";
    }
    if (type === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
      error = "Enter a valid email address.";
    }
    if (type === "topic" && value === "") {
      error = "Select a topic.";
    }
    if (type === "message" && value.length < 10) {
      error = "Add a few more details (10+ characters).";
    }

    setFieldError(field, error);
    return error === "";
  }

  function setFieldError(field, message) {
    const errorEl = contactForm
      ? contactForm.querySelector(`[data-error-for="${field.id}"]`)
      : null;
    if (message) {
      field.setAttribute("aria-invalid", "true");
      if (errorEl) {
        errorEl.textContent = message;
      }
    } else {
      field.removeAttribute("aria-invalid");
      if (errorEl) {
        errorEl.textContent = "";
      }
    }
  }

  function loadCart() {
    try {
      const raw = window.localStorage.getItem(cartStorageKey);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed
        .map((item) => ({
          id: String(item.id),
          qty: Number(item.qty) || 0,
        }))
        .filter((item) => productMap.has(item.id) && item.qty > 0)
        .map((item) => {
          const product = productMap.get(item.id);
          if (!product) {
            return item;
          }
          if (Number.isFinite(product.inventory) && product.inventory > 0) {
            const capped = Math.min(item.qty, product.inventory);
            return { id: item.id, qty: Math.max(1, Math.round(capped)) };
          }
          return { id: item.id, qty: Math.max(1, Math.round(item.qty)) };
        });
    } catch (error) {
      return [];
    }
  }

  function focusElement(element) {
    if (!element || typeof element.focus !== "function") {
      return;
    }
    try {
      element.focus({ preventScroll: true });
    } catch (error) {
      element.focus();
    }
  }

  function saveCart() {
    try {
      window.localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    } catch (error) {
      // Storage might be unavailable; fail silently.
    }
  }
})();