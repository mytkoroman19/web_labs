(function () {
  "use strict";

  let currentData = [];
  let sortAscending = false;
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
      '<a class="btn btn-edit btn-sm" href="edit.html?id=' + clip.id + '">Edit</a>' +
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

  function showError(message) {
    cardsGrid.innerHTML = "";
    const err = document.createElement("div");
    err.className = "empty-state";
    err.textContent = "Не вдалося завантажити дані з сервера: " + message;
    cardsGrid.appendChild(err);
  }

  async function reload() {
    const sort = sortAscending ? "asc" : "desc";
    try {
      currentData = await getClips(searchQuery.trim(), sort);
    } catch (e) {
      showError(e.message);
      return;
    }
    render(currentData);
  }

  async function countTotalViews() {
    try {
      const result = await getTotalViews(searchQuery.trim());
      totalValue.textContent = formatViews(result.total);
      totalBox.hidden = false;
    } catch (e) {
      alert("Не вдалося порахувати: " + e.message);
    }
  }

  async function onSearch() {
    searchQuery = searchInput.value;
    totalBox.hidden = true;
    await reload();
  }

  async function onClear() {
    searchInput.value = "";
    searchQuery = "";
    totalBox.hidden = true;
    await reload();
  }

  async function onSortToggle() {
    sortAscending = sortToggle.checked;
    await reload();
    if (!totalBox.hidden) {
      await countTotalViews();
    }
  }

  async function onCardClick(e) {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    if (btn.dataset.action === "remove") {
      const id = Number(btn.dataset.id);
      const clip = currentData.find(function (c) {
        return c.id === id;
      });
      if (confirm("Видалити «" + (clip ? clip.song : id) + "»?")) {
        try {
          await deleteClip(id);
          await reload();
          totalBox.hidden = true;
        } catch (err) {
          alert("Не вдалося видалити: " + err.message);
        }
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
    reload();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
