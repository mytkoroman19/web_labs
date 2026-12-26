const API_URL = "http://localhost:3000/api/clips";

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  if (!res.ok) {
    let message = "Помилка сервера (" + res.status + ")";
    try {
      const body = await res.json();
      if (body.errors) message = body.errors.join(" ");
      else if (body.error) message = body.error;
    } catch (e) {}
    throw new Error(message);
  }
  if (res.status === 204) return null;
  return res.json();
}

function getClips(search = "", sort = "desc") {
  const params = new URLSearchParams({ search, sort });
  return request(`${API_URL}?${params}`);
}

function getTotalViews(search = "") {
  const params = new URLSearchParams({ search });
  return request(`${API_URL}/total?${params}`);
}

function getClipById(id) {
  return request(`${API_URL}/${id}`);
}

function createClip(data) {
  return request(API_URL, { method: "POST", body: JSON.stringify(data) });
}

function updateClip(id, data) {
  return request(`${API_URL}/${id}`, { method: "PUT", body: JSON.stringify(data) });
}

function deleteClip(id) {
  return request(`${API_URL}/${id}`, { method: "DELETE" });
}
