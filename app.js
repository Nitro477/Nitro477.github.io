const map = new maplibregl.Map({
  container: "map",
  style: "https://tiles.openfreemap.org/styles/fiord",
  center: [121.245, 24.965],
  zoom: 13
});

map.addControl(new maplibregl.NavigationControl(), "top-left");

const points = [
  {
    category: "bike",
    name: "Zhongli Station Bike Hub (Sample)",
    lat: 24.9537,
    lng: 121.2256,
    info: "Bike share dock • Flat station plaza access"
  },
  {
    category: "bike",
    name: "Neili Station Bike Hub (Sample)",
    lat: 24.9875,
    lng: 121.2588,
    info: "Bike share hub • Nearby commuter route"
  },
  {
    category: "transit",
    name: "Accessible Bus Stop — Zhongbei Rd (Sample)",
    lat: 24.9625,
    lng: 121.2412,
    info: "Low-floor bus route • Wide curb cut nearby"
  },
  {
    category: "transit",
    name: "Accessible Bus Stop — Yuan Ze Area (Sample)",
    lat: 24.9703,
    lng: 121.2674,
    info: "Campus corridor stop • Step-free sidewalk approach"
  }
];

const districtLabels = [
  { name: "ZHONGLI", sub: "Transit Hub", lng: 121.2256, lat: 24.9537 },
  { name: "NEILI", sub: "Rail & Commute", lng: 121.2588, lat: 24.9875 },
  { name: "YUAN ZE AREA", sub: "Campus Corridor", lng: 121.2674, lat: 24.9703 }
];

const routeBadges = [
  { code: "BIKE-1", label: "Neili → Yuan Ze Path", lng: 121.2631, lat: 24.9789 }
];

const markers = {
  bike: [],
  transit: [],
  labels: [],
  badges: []
};

points.forEach((pt) => {
  const el = document.createElement("div");
  el.style.width = "16px";
  el.style.height = "16px";
  el.style.borderRadius = "50%";
  el.style.backgroundColor = pt.category === "bike" ? "#10b981" : "#38bdf8";
  el.style.border = "2.5px solid #ffffff";
  el.style.boxShadow = "0 2px 6px rgba(0,0,0,0.4)";
  el.style.cursor = "pointer";

  const popup = new maplibregl.Popup({ offset: 14 }).setHTML(
    `<div style="color:#111827;font-size:13px;"><strong>${pt.name}</strong><br/>${pt.info}</div>`
  );

  const marker = new maplibregl.Marker({ element: el })
    .setLngLat([pt.lng, pt.lat])
    .setPopup(popup)
    .addTo(map);

  markers[pt.category].push(marker);
});

districtLabels.forEach((area) => {
  const el = document.createElement("div");
  el.style.pointerEvents = "none";
  el.style.textAlign = "center";
  el.style.transform = "translate(-50%, -135%)";
  el.innerHTML = `
    <div style="
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.14em;
      color: rgba(243, 244, 246, 0.92);
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.95), 0 0 2px rgba(0, 0, 0, 0.9);
    ">${area.name}</div>
    <div style="
      font-size: 10px;
      color: rgba(156, 163, 175, 0.9);
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95);
    ">${area.sub}</div>
  `;

  const marker = new maplibregl.Marker({ element: el })
    .setLngLat([area.lng, area.lat])
    .addTo(map);

  markers.labels.push(marker);
});

routeBadges.forEach((badge) => {
  const el = document.createElement("div");
  el.style.pointerEvents = "none";
  el.style.display = "inline-flex";
  el.style.alignItems = "center";
  el.style.gap = "5px";
  el.style.padding = "3px 8px";
  el.style.borderRadius = "999px";
  el.style.background = "rgba(17, 24, 39, 0.92)";
  el.style.border = "1px solid rgba(245, 158, 11, 0.7)";
  el.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.45)";
  el.style.fontSize = "10px";
  el.style.fontWeight = "700";
  el.style.color = "#fbbf24";
  el.innerHTML = `<span>${badge.code}</span><span style="color:#e5e7eb;font-weight:500;">${badge.label}</span>`;

  const marker = new maplibregl.Marker({ element: el })
    .setLngLat([badge.lng, badge.lat])
    .addTo(map);

  markers.badges.push(marker);
});

map.on("load", () => {
  map.getStyle().layers.forEach((layer) => {
    const id = layer.id.toLowerCase();
    if (
      layer.type === "fill" &&
      (id.includes("park") || id.includes("grass") || id.includes("wood") || id.includes("green"))
    ) {
      map.setPaintProperty(layer.id, "fill-color", "#1d3534");
    }
  });

  map.addSource("corridor-source", {
    type: "geojson",
    data: {
      type: "Feature",
      properties: { name: "Step-Free & Low-Slope Commute Corridor (Sample)" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.2588, 24.9875],
          [121.2674, 24.9703]
        ]
      }
    }
  });

  map.addLayer({
    id: "corridor-layer",
    type: "line",
    source: "corridor-source",
    layout: { "line-join": "round", "line-cap": "round" },
    paint: {
      "line-color": "#f59e0b",
      "line-width": 5,
      "line-opacity": 0.95
    }
  });
});

// Update summary counters
document.getElementById("stat-bike-count").textContent =
  points.filter((p) => p.category === "bike").length;
document.getElementById("stat-transit-count").textContent =
  points.filter((p) => p.category === "transit").length;
document.getElementById("stat-corridor-count").textContent = 1;

// Layer toggles
document.getElementById("filter-bike").addEventListener("change", (e) => {
  markers.bike.forEach((m) => (e.target.checked ? m.addTo(map) : m.remove()));
});

document.getElementById("filter-transit").addEventListener("change", (e) => {
  markers.transit.forEach((m) => (e.target.checked ? m.addTo(map) : m.remove()));
});

document.getElementById("filter-corridors").addEventListener("change", (e) => {
  if (map.getLayer("corridor-layer")) {
    map.setLayoutProperty(
      "corridor-layer",
      "visibility",
      e.target.checked ? "visible" : "none"
    );
  }
});

// Quick focus buttons
document.querySelectorAll(".chip-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const lat = parseFloat(btn.dataset.lat);
    const lng = parseFloat(btn.dataset.lng);
    const zoom = parseInt(btn.dataset.zoom, 10) || 15;
    map.flyTo({ center: [lng, lat], zoom, speed: 1.2 });
  });
});

// CO2 & Commute Calculator
const modeFactors = {
  bike: { factor: 0, speedKmh: 15, label: "Bike" },
  bus: { factor: 0.03, speedKmh: 20, label: "Accessible Bus" },
  walk: { factor: 0, speedKmh: 5, label: "Walking" }
};

document.getElementById("calc-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const km = parseFloat(document.getElementById("distance-km").value) || 0;
  const modeKey = document.getElementById("mode-select").value;
  const baselinePerKm = parseFloat(document.getElementById("baseline-select").value) || 0.07;

  const mode = modeFactors[modeKey];
  const savedKg = Math.max(0, km * (baselinePerKm - mode.factor)).toFixed(2);
  const minutes = Math.max(1, Math.round((km / mode.speedKmh) * 60));

  document.getElementById("calc-result").innerHTML = `
    <div class="result-highlight">${savedKg} kg CO₂ Saved</div>
    <div class="result-sub">Estimated ${mode.label} Time: ~${minutes} min</div>
  `;
});

// Community / Accessibility Notes
document.getElementById("report-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const loc = document.getElementById("note-location").value.trim();
  const detail = document.getElementById("note-detail").value.trim();
  if (!loc || !detail) return;

  const li = document.createElement("li");
  li.innerHTML = `<strong>${escapeHtml(loc)}:</strong> ${escapeHtml(detail)}`;
  document.getElementById("notes-list").prepend(li);

  e.target.reset();
});

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}