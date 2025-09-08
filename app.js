/* search results */

document.addEventListener("DOMContentLoaded", () => {
  const searchButton = document.getElementById("searchButton");
  const searchInput = document.getElementById("searchInput");
  const resultsContainer = document.getElementById("searchResults");

  async function searchMovies(query) {
    const apiKey = "15ed1230";
    const url = `https://www.omdbapi.com/?s=${encodeURIComponent(
      query
    )}&apikey=${apiKey}`;

    const loadingIndicator = document.getElementById("loadingIndicator");
    const resultsContainer = document.getElementById("searchResults");

    loadingIndicator.classList.remove("hidden");
    resultsContainer.innerHTML = "";

    try {
      const res = await fetch(url);
      const data = await res.json();
      loadingIndicator.classList.add("hidden");

      if (data.Response === "True") {
        data.Search.slice(0, 10).forEach((movie) => {
          const movieDiv = document.createElement("div");
          movieDiv.classList.add("movie-card");
          movieDiv.innerHTML = `
          <h3>${movie.Title}</h3>
          <p>${movie.Year}</p>
          <img src="${
            movie.Poster !== "N/A" ? movie.Poster : "placeholder.jpg"
          }" alt="${movie.Title}" />
        `;
          resultsContainer.appendChild(movieDiv);
        });
      } else {
        resultsContainer.innerHTML = `<p>No results found for "${query}".</p>`;
      }
    } catch (err) {
      console.error("API Error:", err);
      loadingIndicator.classList.add("hidden");
      resultsContainer.innerHTML = `<p>Error fetching data.</p>`;
    }
  }

  searchButton.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query) searchMovies(query);
  });

  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      const query = searchInput.value.trim();
      if (query) searchMovies(query);
    }
  });
});

/* hamburger */

function openMenu() {
  document.body.classList.add("menu--open");
}

function closeMenu() {
  document.body.classList.remove("menu--open");
}

/* background pics */

const ICON_SOURCES = [
  "film-solid-full.svg",
  "ticket-simple-solid-full.svg",
  "video-solid-full.svg",
  "film-solid-full.svg",
  "ticket-simple-solid-full.svg",
  "video-solid-full.svg",
];

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function scatterIcons() {
  const layer = document.getElementById("bg-icons");
  if (!layer) return;

  const base = Math.max(12, Math.floor(window.innerWidth / 80));
  layer.innerHTML = "";

  for (let i = 0; i < base; i++) {
    const img = document.createElement("img");
    img.src = ICON_SOURCES[Math.floor(Math.random() * ICON_SOURCES.length)];
    img.alt = "";

    const size = rand(28, 90);
    img.style.position = "absolute";
    img.style.width = `${size}px`;
    img.style.height = "auto";
    img.style.left = `${rand(0, 100)}%`;
    img.style.top = `${rand(0, 100)}%`;
    img.style.transform = `translate(-50%, -50%) rotate(${rand(0, 360)}deg)`;
    img.style.opacity = `${rand(0.08, 0.18)}`;

    layer.appendChild(img);
  }
}

function debounce(fn, wait = 200) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

window.addEventListener("load", scatterIcons);
window.addEventListener("resize", debounce(scatterIcons, 200));
