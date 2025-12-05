const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn ? menuBtn.querySelector("i") : null;

if (menuBtn && navLinks && menuBtnIcon) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
  });

  navLinks.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-line");
  });
}

/* ScrollReveal animations (only if library loaded) */
const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

if (window.ScrollReveal) {
  ScrollReveal().reveal(".header__image img", {
    ...scrollRevealOption,
    origin: "right",
  });
  ScrollReveal().reveal(".header__content div", {
    duration: 1000,
    delay: 500,
  });
  ScrollReveal().reveal(".header__content h1", {
    ...scrollRevealOption,
    delay: 1000,
  });
  ScrollReveal().reveal(".header__content p", {
    ...scrollRevealOption,
    delay: 1500,
  });

  ScrollReveal().reveal(".deals__card", {
    ...scrollRevealOption,
    interval: 200,
  });

  ScrollReveal().reveal(".about__image img", {
    ...scrollRevealOption,
    origin: "right",
  });
  ScrollReveal().reveal(".about__card", {
    duration: 1000,
    interval: 200,
    delay: 300,
  });

  ScrollReveal().reveal(".product__card", {
    ...scrollRevealOption,
    interval: 150,
  });
}

/* Swiper (only if available) */
if (window.Swiper) {
  const swiper = new Swiper(".swiper", {
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
  });
}

/* Product click → go to product details page */
function openProduct(name, price, image) {
  localStorage.setItem("productName", name);
  localStorage.setItem("productPrice", price);
  localStorage.setItem("productImage", image);
  window.location.href = "product.html";
}

const globalSearch = document.getElementById("globalSearch");
if (globalSearch) {
  globalSearch.addEventListener("keyup", () => {
    const value = globalSearch.value.toLowerCase();
    const cards = document.querySelectorAll(".product__card");

    cards.forEach(card => {
      const text = card.innerText.toLowerCase();
      card.style.display = text.includes(value) ? "block" : "none";
    });
  });
}


/* Make openProduct available globally (for other JS files) */
window.openProduct = openProduct;

/* NAV SEARCH OPEN/CLOSE */
const navSearch = document.getElementById("nav-search");
const searchIcon = document.getElementById("searchIcon");
const searchInput = document.getElementById("globalSearch");
const suggestionBox = document.getElementById("searchSuggestions");

searchIcon.addEventListener("click", () => {
  navSearch.classList.toggle("open");
  if (navSearch.classList.contains("open")) {
    searchInput.focus();
  } else {
    suggestionBox.classList.remove("show");
  }
});

/* AUTO-SUGGESTIONS */
const suggestions = [
  "Jeans", "Shoes", "Dress", "Shirts", "Sweaters",
  "Chinos", "Tops", "Handbags", "Hoodies", "Jackets"
];

searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();

  if (!value) {
    suggestionBox.classList.remove("show");
    return;
  }

  const filtered = suggestions.filter(item =>
    item.toLowerCase().includes(value)
  );

  suggestionBox.innerHTML = filtered
    .map(item => `<li>${item}</li>`)
    .join("");

  suggestionBox.classList.add("show");
});

/* When clicking a suggestion */
suggestionBox.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    searchInput.value = e.target.textContent;
    suggestionBox.classList.remove("show");
  }
});
