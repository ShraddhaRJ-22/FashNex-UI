/* ============================================
   FashNex – Recommendation Page Script
   Connected to Flask Backend
============================================ */

// Backend API
const API_BASE = "http://127.0.0.1:5000";

/* -----------------------------
   GET Weather Recommendations
------------------------------*/
async function getWeatherRecs() {
  const weather = document.getElementById("weatherSelect").value;
  const recList = document.getElementById("rec-list");

  recList.innerHTML = `<p style="font-size:18px;">⏳ Getting recommendations...</p>`;

  try {
    const response = await fetch(`${API_BASE}/recommend?weather=${weather}`);
    const data = await response.json();

    if (!data || data.length === 0) {
      recList.innerHTML = `<p>No recommendations available.</p>`;
      return;
    }

    renderRecommendations(data);

  } catch (error) {
    console.error("Fetch error:", error);
    recList.innerHTML = `<p style="color:red;">Server Error. Backend not running?</p>`;
  }
}

/* -----------------------------
   Render Product Cards
------------------------------*/
function renderRecommendations(items) {
  const recList = document.getElementById("rec-list");
  recList.innerHTML = "";

  items.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "product__card";

    card.onclick = () => openProduct(item.name, item.price || "N/A", item.image);

    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h4>${item.name}</h4>
      <p>${item.weather ? "Weather: " + item.weather : ""}</p>
    `;

    recList.appendChild(card);
  });
}

/* ---------------------------------
   GET Similar Items (Optional)
----------------------------------*/
async function getSimilar(index) {
  const recList = document.getElementById("rec-list");

  recList.innerHTML = `<p>⏳ Getting similar items...</p>`;

  try {
    const response = await fetch(`${API_BASE}/similar/${index}`);
    const data = await response.json();

    if (!data || data.length === 0) {
      recList.innerHTML = `<p>No similar items found.</p>`;
      return;
    }

    renderRecommendations(data);

  } catch (error) {
    console.error("Error fetching similar:", error);
    recList.innerHTML = `<p style="color:red;">Error fetching similar items.</p>`;
  }
}

console.log("recommend.js loaded!");
