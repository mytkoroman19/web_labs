(function () {
  "use strict";

  let currentData = clips.slice();
  let sortByViewsDesc = false;
  let searchQuery = "";

  const cardsGrid = document.getElementById("cardsGrid");
  const searchInput = document.getElementById("searchInput");
  const btnSearch = document.getElementById("btnSearch");
  const btnClear = document.getElementById("btnClear");
  const sortToggle = document.getElementById("sortToggle");
  const btnCount = document.getElementById("btnCount");
  const totalBox = document.getElementById("totalBox");
  const totalValue = document.getElementById("totalValue");

  function formatNumber(num) {
    return Number(num || 0).toLocaleString("uk-UA");
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m + ":" + String(s).padStart(2, "0");
  }

  function formatViews(n) {
    if (n >= 1e9) return (n / 1e9).toFixed(1) + "B";
    if (n >= 1e6) return (n / 1e6).toFixed(0) + "M";
    return formatNumber(n);
  }

  function createCard(clip) {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.id = clip.id;
    card.innerHTML =
      '<img class="card-image" src="' + clip.image + '" alt="' + clip.song + '" loading="lazy">' +
      '<div class="card-body">' +
      '<h3 class="card-title">' + clip.song + "</h3>" +
      '<p class="card-artist">' + clip.artist + "</p>" +
      '<div class="card-stats">' +
      '<div class="stat"><span class="stat-label">Тривалість</span><span class="stat-value">' + formatDuration(clip.duration) + "</span></div>" +
      '<div class="stat"><span class="stat-label">Перегляди</span><span class="stat-value">' + formatViews(clip.views) + "</span></div>" +
      "</div>" +
      '<p class="card-meta">Оновлено: ' + clip.lastUpdated + "</p>" +
      '<div class="card-actions">' +
      '<button class="btn btn-edit btn-sm" data-action="edit" data-id="' + clip.id + '">Edit</button>' +
      '<button class="btn btn-remove btn-sm" data-action="remove" data-id="' + clip.id + '">Remove</button>' +
      "</div></div>";
    return card;
  }

  function render(list) {
    cardsGrid.innerHTML = "";
    if (list.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "Нічого не знайдено. Спробуйте змінити пошук.";
      cardsGrid.appendChild(empty);
      return;
    }
    list.map(createCard).forEach(function (card) {
      cardsGrid.appendChild(card);
    });
  }

  function applyFiltersAndSort() {
    let result = clips.slice();
    if (searchQuery.trim() !== "") {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(function (c) {
        return (
          c.artist.toLowerCase().includes(q) ||
          c.song.toLowerCase().includes(q)
        );
      });
    }
    if (sortByViewsDesc) {
      result = result.sort(function (a, b) {
        return b.views - a.views;
      });
    }
    currentData = result;
    render(currentData);
  }

  function countTotalViews() {
    const total = currentData.reduce(function (sum, c) {
      return sum + c.views;
    }, 0);
    totalValue.textContent = formatViews(total);
    totalBox.hidden = false;
  }

  function onSearch() {
    searchQuery = searchInput.value;
    applyFiltersAndSort();
    totalBox.hidden = true;
  }

  function onClear() {
    searchInput.value = "";
    searchQuery = "";
    applyFiltersAndSort();
    totalBox.hidden = true;
  }

  function onSortToggle() {
    sortByViewsDesc = sortToggle.checked;
    applyFiltersAndSort();
    totalBox.hidden = true;
  }

  function onCardClick(e) {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const clip = clips.find(function (c) {
      return c.id === id;
    });
    if (btn.dataset.action === "edit") {
      alert("Edit: " + (clip ? clip.song + " — " + clip.artist : id));
    } else if (btn.dataset.action === "remove") {
      if (confirm("Видалити «" + (clip ? clip.song : id) + "»?")) {
        const idx = clips.findIndex(function (c) {
          return c.id === id;
        });
        if (idx !== -1) clips.splice(idx, 1);
        applyFiltersAndSort();
        totalBox.hidden = true;
      }
    }
  }

  function init() {
    btnSearch.addEventListener("click", onSearch);
    btnClear.addEventListener("click", onClear);
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") onSearch();
    });
    sortToggle.addEventListener("change", onSortToggle);
    btnCount.addEventListener("click", countTotalViews);
    cardsGrid.addEventListener("click", onCardClick);
    applyFiltersAndSort();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
