function getFormData(form) {
  return {
    artist: form.artist.value.trim(),
    song: form.song.value.trim(),
    duration: Number(form.duration.value),
    views: Number(form.views.value)
  };
}

function validateFormData(data) {
  const errors = [];
  if (!data.artist || data.artist.length < 2) {
    errors.push("Ім'я виконавця має містити мінімум 2 символи.");
  }
  if (!data.song || data.song.length < 1) {
    errors.push("Назва пісні обов'язкова.");
  }
  if (!data.duration || data.duration < 1 || data.duration > 3600) {
    errors.push("Тривалість має бути від 1 до 3600 секунд.");
  }
  if (data.views < 0 || isNaN(data.views)) {
    errors.push("Кількість переглядів не може бути від'ємною.");
  }
  return errors;
}

function handleCreateSubmit(e) {
  e.preventDefault();
  const form = e.target;
  if (!form.checkValidity()) {
    form.reportValidity();
    showModal("Помилка валідації", "Заповніть усі поля правильно.", "error");
    return;
  }
  const data = getFormData(form);
  const errors = validateFormData(data);
  if (errors.length) {
    showModal("Помилка", errors.join(" "), "error");
    return;
  }
  const list = loadClips();
  const newClip = {
    id: getNextId(list),
    artist: data.artist,
    song: data.song,
    duration: data.duration,
    views: data.views,
    image: "assets/clip" + ((list.length % 8) + 1) + ".jpg",
    lastUpdated: "just now"
  };
  list.push(newClip);
  saveClips(list);
  showModal("Успіх", "Кліп «" + newClip.song + "» — " + newClip.artist + " додано!", "success");
  form.reset();
  setTimeout(function () {
    window.location.href = "index.html";
  }, 1500);
}

function handleEditSubmit(e) {
  e.preventDefault();
  const form = e.target;
  if (!form.checkValidity()) {
    form.reportValidity();
    showModal("Помилка валідації", "Заповніть усі поля правильно.", "error");
    return;
  }
  const data = getFormData(form);
  const errors = validateFormData(data);
  if (errors.length) {
    showModal("Помилка", errors.join(" "), "error");
    return;
  }
  const id = Number(form.dataset.id);
  const list = loadClips();
  const idx = list.findIndex(function (c) {
    return c.id === id;
  });
  if (idx === -1) {
    showModal("Помилка", "Кліп не знайдено.", "error");
    return;
  }
  list[idx] = {
    id: list[idx].id,
    artist: data.artist,
    song: data.song,
    duration: data.duration,
    views: data.views,
    image: list[idx].image,
    lastUpdated: "just now"
  };
  saveClips(list);
  showModal("Успіх", "Кліп «" + data.song + "» оновлено!", "success");
  setTimeout(function () {
    window.location.href = "index.html";
  }, 1500);
}

function initCreateForm() {
  const form = document.getElementById("clipForm");
  if (form) form.addEventListener("submit", handleCreateSubmit);
}

function initEditForm() {
  const form = document.getElementById("clipForm");
  if (!form) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  if (!id) {
    showModal("Помилка", "Не вказано ID кліпу.", "error");
    return;
  }
  const clip = getClipById(id);
  if (!clip) {
    showModal("Помилка", "Кліп з id=" + id + " не знайдено.", "error");
    return;
  }
  form.dataset.id = clip.id;
  form.artist.value = clip.artist;
  form.song.value = clip.song;
  form.duration.value = clip.duration;
  form.views.value = clip.views;
  form.addEventListener("submit", handleEditSubmit);
}
