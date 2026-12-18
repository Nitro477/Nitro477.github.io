// =====================================================
// Accessible Transit & Bike-Route Planner
// Map library: MapLibre GL (free map tiles from OpenFreeMap)
// Live data:  YouBike 2.0 stations (official YouBike feed)
// Routes:     OpenStreetMap routing (routing.openstreetmap.de)
// =====================================================

// =====================================================
// TEXT IN TWO LANGUAGES
// Each key is used by data-i18n="key" in index.html or by t("key") below.
// {name} parts get filled in with numbers or names.
// =====================================================
const TEXT = {
  en: {
    title: "Accessible Transit & Bike-Route Planner",
    subtitle: "Low-carbon, step-free commuting in Taoyuan & Zhongli",
    sdg11: "SDG 11 · Sustainable Cities",
    sdg13: "SDG 13 · Climate Action",
    statBikes: "YouBike Stations",
    statStops: "Accessible Stations",
    statSaved: "kg CO₂ Saved",
    routeTitle: "Directions",
    routeTo: "To {name}",
    stepWalkToBike: "Walk to YouBike {name}",
    stepBikesThere: "{n} bikes there now",
    stepRide: "Ride YouBike to {name}",
    stepDocksThere: "{n} empty docks there now",
    stepWalk: "Walk to {name}",
    stepOwnBike: "Bike to {name}",
    youbikeJustWalk: "No YouBike trip needed here, so this is a walking route.",
    routeClear: "✕ Clear route",
    routeLoading: "Finding a route…",
    routeError: "Could not find a route. Check your internet and try again.",
    routeNeedLocation: "Allow location so we know where to start the route.",
    walk: "walking",
    bike: "biking",
    walkHere: "🚶 Walk",
    youbikeHere: "🚲 YouBike",
    bikeHere: "🚴 My bike",
    distance: "total distance",
    time: "total time",
    arrive: "arrive about",
    myLocation: "My Location",
    trackHint: "Tap the button to show where you are. Your location stays on your phone and is never uploaded.",
    trackStart: "📍 Start Tracking",
    trackStop: "⏹ Stop Tracking",
    trackFinding: "Finding you… allow location when your phone asks.",
    trackLive: "Tracking your position live.",
    trackStopped: "Tracking stopped.",
    trackDenied: "Location permission was denied. Allow location for this site in your browser settings.",
    trackNoGps: "Can't get your position. Check that GPS / Location is turned on.",
    trackNoSupport: "Sorry, this browser does not support location.",
    followMe: "Keep the map centred on me",
    accuracy: "Accuracy",
    speed: "Speed",
    travelled: "Distance travelled",
    timeTracking: "Time tracking",
    nearestBikes: "Nearest YouBike with bikes",
    nearestStop: "Nearest train / MRT station",
    nearestLoading: "(YouBike data is still loading…)",
    bikesDocks: "{bikes} bikes · {docks} docks",
    useTrip: "Use my trip in the CO₂ calculator",
    resetTrip: "Reset trip",
    tripReset: "Trip reset",
    tripSaved: "Trip saved to My Impact: {km} km",
    calcSetTo: "Calculator set to your trip: {km} km",
    layersTitle: "Map Layers & Quick Jump",
    layerBikes: "YouBike Stations (live)",
    layerStops: "Train, MRT & HSR Stations",
    layerNotes: "Community Notes",
    refresh: "↻ Refresh",
    ybLoading: "Loading live YouBike stations…",
    ybLoaded: "{n} live stations · updated {time}",
    ybError: "Could not load YouBike data. Check your internet and press Refresh.",
    zhongli: "Zhongli Station",
    neili: "Neili Station",
    yuanze: "Yuan Ze University",
    showAll: "Show All Taoyuan",
    calcTitle: "Commute & CO₂ Savings",
    calcDistance: "Trip Distance (km)",
    calcMode: "Planned Low-Carbon Mode",
    modeBike: "Bike / YouBike (0 kg CO₂/km)",
    modeBus: "Accessible Bus / Transit (~0.03 kg CO₂/km)",
    modeWalk: "Walking / Step-Free Path (0 kg CO₂/km)",
    calcReplaced: "Replaced Trip Type",
    baseScooter: "Gas Scooter (~0.07 kg CO₂/km)",
    baseCar: "Passenger Car (~0.17 kg CO₂/km)",
    calcBtn: "Calculate Impact",
    calcSaved: "{kg} kg CO₂ saved",
    calcTime: "Estimated {mode} time: ~{min} min",
    calcYear: "Every school day for a year: ~{kg} kg CO₂",
    calcNeedKm: "Enter a distance above 0 km.",
    saveCalc: "＋ Add this trip to My Impact",
    calcNote: "Emission values are rough estimates for a class project, not official figures.",
    modeNameBike: "Bike",
    modeNameBus: "Accessible Bus",
    modeNameWalk: "Walking",
    impactTitle: "My Impact",
    trips: "trips",
    kgSaved: "kg CO₂ saved",
    impactTree: "≈ what one tree absorbs in {days} days (a tree takes in about 21 kg of CO₂ a year).",
    tripsEmpty: "No trips yet. Track a trip and press Stop, or add one from the calculator.",
    clearTrips: "Clear history",
    clearTripsConfirm: "Delete all saved trips?",
    notesTitle: "Route & Accessibility Notes",
    noteLocation: "Location / Stop",
    noteLocationPh: "e.g., Zhongli Station or Neili",
    noteDetail: "Accessibility or Path Note",
    noteDetailPh: "e.g., Smooth ramp or busy lane",
    notePin: "Pin this note on the map (tap the map to choose a spot)",
    addNote: "Add Note",
    notesEmpty: "No notes yet. Notes are saved in this browser.",
    onMap: "📌 on map",
    noteSaved: "Note saved",
    notePinHere: "Pinned at your location. Tap the map to move it.",
    notePinTap: "Tap the map where this note belongs",
    noteSpotChosen: "Spot chosen. Now press Add Note.",
    noteNeedSpot: "Tap the map to choose where this note goes",
    lightMap: "☀️ Light map",
    darkMap: "🌙 Dark map",
    legend: "Legend",
    legendMany: "YouBike: 3+ bikes",
    legendFew: "YouBike: 1–2 bikes",
    legendNone: "YouBike: no bikes",
    legendStop: "Station: wheelchair accessible",
    legendUnknown: "Station: access not confirmed",
    accessYes: "♿ Wheelchair accessible (OpenStreetMap)",
    accessUnknown: "Access not confirmed yet. Been there? Add a note!",
    legendRoute: "Directions: bike",
    legendRouteWalk: "Directions: walk",
    legendNote: "Community Note",
    legendMe: "You",
    popupBikes: "bikes",
    popupDocks: "empty docks",
    popupUpdated: "Updated {time}",
    searchLabel: "Search places, addresses or YouBike stations",
    searchPh: "e.g. convenience store, SOGO, 中原大學, Zhongzheng Rd 200",
    searching: "Searching…",
    searchNone: "Nothing found. Try a shorter name, or the street in English (e.g. Zhongzheng Rd 200).",
    searchError: "Search is not working right now. Check your internet and try again.",
    searchCredit: "Closest first · places from OpenStreetMap",
    nearbyTitle: "{name} near you",
    nearbyTitleMap: "{name} near the map centre",
    nearbyTap: "Tap to list the closest ones",
    nearbyFound: "{n} {name} closest to you, nearest first",
    nearbyFoundMap: "{n} {name} near the map centre. Allow location to search near you.",
    nearbyNone: "No {name} found within 2 km.",
    searchClear: "✕ Clear",
    recent: "Recent",
    recentTitle: "Your recent searches",
    showingFor: "Showing results for \"{q}\"",
    langButton: "中文"
  },
  zh: {
    title: "無障礙交通與自行車路線規劃",
    subtitle: "桃園與中壢的低碳、無障礙通勤",
    sdg11: "SDG 11 · 永續城市",
    sdg13: "SDG 13 · 氣候行動",
    statBikes: "YouBike 站點",
    statStops: "無障礙車站",
    statSaved: "公斤 CO₂ 減量",
    routeTitle: "路線導航",
    routeTo: "前往 {name}",
    stepWalkToBike: "步行到 YouBike {name}",
    stepBikesThere: "現在有 {n} 台車",
    stepRide: "騎 YouBike 到 {name}",
    stepDocksThere: "現在有 {n} 個空位",
    stepWalk: "步行到 {name}",
    stepOwnBike: "騎車到 {name}",
    youbikeJustWalk: "這裡不需要騎 YouBike，所以顯示步行路線。",
    routeClear: "✕ 清除路線",
    routeLoading: "正在規劃路線…",
    routeError: "找不到路線，請檢查網路後再試一次。",
    routeNeedLocation: "請允許定位，才能知道路線的起點。",
    walk: "步行",
    bike: "騎車",
    walkHere: "🚶 步行",
    youbikeHere: "🚲 YouBike",
    bikeHere: "🚴 自己的車",
    distance: "總距離",
    time: "總時間",
    arrive: "預計抵達",
    myLocation: "我的位置",
    trackHint: "按下按鈕顯示你的位置。位置只留在你的手機上，不會上傳。",
    trackStart: "📍 開始追蹤",
    trackStop: "⏹ 停止追蹤",
    trackFinding: "定位中… 手機詢問時請允許定位。",
    trackLive: "正在即時追蹤你的位置。",
    trackStopped: "已停止追蹤。",
    trackDenied: "定位權限被拒絕。請在瀏覽器設定中允許此網站使用位置。",
    trackNoGps: "無法取得位置，請確認 GPS／定位服務已開啟。",
    trackNoSupport: "抱歉，此瀏覽器不支援定位。",
    followMe: "地圖跟著我移動",
    accuracy: "精準度",
    speed: "速度",
    travelled: "移動距離",
    timeTracking: "追蹤時間",
    nearestBikes: "最近有車的 YouBike",
    nearestStop: "最近的火車／捷運站",
    nearestLoading: "（YouBike 資料載入中…）",
    bikesDocks: "{bikes} 台車 · {docks} 個空位",
    useTrip: "把我的行程放進 CO₂ 計算機",
    resetTrip: "重設行程",
    tripReset: "行程已重設",
    tripSaved: "行程已存到「我的影響」：{km} 公里",
    calcSetTo: "計算機已設為你的行程：{km} 公里",
    layersTitle: "地圖圖層與快速前往",
    layerBikes: "YouBike 站點（即時）",
    layerStops: "火車、捷運與高鐵站",
    layerNotes: "社群筆記",
    refresh: "↻ 重新整理",
    ybLoading: "正在載入即時 YouBike 站點…",
    ybLoaded: "{n} 個即時站點 · 更新於 {time}",
    ybError: "無法載入 YouBike 資料，請檢查網路後按重新整理。",
    zhongli: "中壢車站",
    neili: "內壢車站",
    yuanze: "元智大學",
    showAll: "顯示整個桃園",
    calcTitle: "通勤與 CO₂ 減量",
    calcDistance: "行程距離（公里）",
    calcMode: "預計的低碳交通方式",
    modeBike: "自行車／YouBike（0 公斤 CO₂/公里）",
    modeBus: "無障礙公車／大眾運輸（約 0.03 公斤 CO₂/公里）",
    modeWalk: "步行／無障礙步道（0 公斤 CO₂/公里）",
    calcReplaced: "取代的交通方式",
    baseScooter: "燃油機車（約 0.07 公斤 CO₂/公里）",
    baseCar: "汽車（約 0.17 公斤 CO₂/公里）",
    calcBtn: "計算影響",
    calcSaved: "減少 {kg} 公斤 CO₂",
    calcTime: "預估{mode}時間：約 {min} 分鐘",
    calcYear: "每個上學日都這樣，一年約 {kg} 公斤 CO₂",
    calcNeedKm: "請輸入大於 0 的距離。",
    saveCalc: "＋ 把這趟加到「我的影響」",
    calcNote: "排放數值是課堂專題的粗略估計，不是官方數據。",
    modeNameBike: "騎車",
    modeNameBus: "搭公車",
    modeNameWalk: "步行",
    impactTitle: "我的影響",
    trips: "趟行程",
    kgSaved: "公斤 CO₂ 減量",
    impactTree: "≈ 一棵樹 {days} 天吸收的 CO₂（一棵樹一年約吸收 21 公斤）。",
    tripsEmpty: "還沒有行程。追蹤一趟後按停止，或從計算機加入。",
    clearTrips: "清除紀錄",
    clearTripsConfirm: "要刪除所有已存的行程嗎？",
    notesTitle: "路線與無障礙筆記",
    noteLocation: "地點／站名",
    noteLocationPh: "例如：中壢車站或內壢",
    noteDetail: "無障礙或路況筆記",
    noteDetailPh: "例如：坡道平順或車道繁忙",
    notePin: "把這則筆記釘在地圖上（點地圖選擇位置）",
    addNote: "新增筆記",
    notesEmpty: "還沒有筆記。筆記會存在這個瀏覽器裡。",
    onMap: "📌 在地圖上",
    noteSaved: "筆記已儲存",
    notePinHere: "已釘在你的位置，點地圖可以移動。",
    notePinTap: "點地圖選擇這則筆記的位置",
    noteSpotChosen: "位置已選好，請按新增筆記。",
    noteNeedSpot: "請點地圖選擇筆記的位置",
    lightMap: "☀️ 淺色地圖",
    darkMap: "🌙 深色地圖",
    legend: "圖例",
    legendMany: "YouBike：3 台以上",
    legendFew: "YouBike：1–2 台",
    legendNone: "YouBike：沒有車",
    legendStop: "車站：輪椅可通行",
    legendUnknown: "車站：無障礙未確認",
    accessYes: "♿ 輪椅可通行（OpenStreetMap）",
    accessUnknown: "無障礙設施尚未確認。去過嗎？新增一則筆記吧！",
    legendRoute: "導航：騎車",
    legendRouteWalk: "導航：步行",
    legendNote: "社群筆記",
    legendMe: "你",
    popupBikes: "台車",
    popupDocks: "個空位",
    popupUpdated: "更新於 {time}",
    searchLabel: "搜尋地點、地址或 YouBike 站",
    searchPh: "例如：便利商店、SOGO、中原大學、中正路",
    searching: "搜尋中…",
    searchNone: "找不到結果。試試較短的名稱，或用英文輸入路名（例如 Zhongzheng Rd 200）。",
    searchError: "搜尋暫時無法使用，請檢查網路後再試一次。",
    searchCredit: "由近到遠 · 地點資料來自 OpenStreetMap",
    nearbyTitle: "你附近的{name}",
    nearbyTitleMap: "地圖中心附近的{name}",
    nearbyTap: "點一下列出最近的地點",
    nearbyFound: "離你最近的 {n} 間{name}，由近到遠",
    nearbyFoundMap: "地圖中心附近的 {n} 間{name}。允許定位即可搜尋你附近。",
    nearbyNone: "2 公里內找不到{name}。",
    searchClear: "✕ 清除",
    recent: "最近",
    recentTitle: "最近的搜尋",
    showingFor: "顯示「{q}」的結果",
    langButton: "English"
  }
};

let lang = localStorage.getItem("lang") || "en";

// t("key") gives the text in the current language.
// t("key", { km: 3 }) also fills in {km}.
function t(key, values) {
  let text = TEXT[lang][key] || TEXT.en[key] || key;
  if (values) {
    for (const name in values) {
      text = text.replace("{" + name + "}", values[name]);
    }
  }
  return text;
}

// =====================================================
// MAP
// =====================================================
// Two map looks: dark (default) and light (easier to read outside in sunlight)
const MAP_STYLES = {
  dark: "https://tiles.openfreemap.org/styles/fiord",
  light: "https://tiles.openfreemap.org/styles/liberty"
};

const map = new maplibregl.Map({
  container: "map",
  style: MAP_STYLES.dark,
  center: [121.245, 24.965],
  zoom: 13
});

map.addControl(new maplibregl.NavigationControl(), "top-left");

// ---------- Data ----------
// YouBike stations come live from the official YouBike feed (see the YOUBIKE section).
// Train, MRT and High Speed Rail stations around Zhongli.
// Locations and "wheelchair" come from OpenStreetMap (checked Dec 2026).
// accessible: true  = OpenStreetMap says wheelchair=yes
// accessible: false = not listed yet, so we ask users to check and add a note
const points = [
  {
    name: "TRA Zhongli Station",
    nameZh: "臺鐵中壢車站",
    line: "Taiwan Railway",
    lineZh: "臺鐵",
    lat: 24.95332,
    lng: 121.22616,
    accessible: true
  },
  {
    name: "TRA Taoyuan Station",
    nameZh: "臺鐵桃園車站",
    line: "Taiwan Railway",
    lineZh: "臺鐵",
    lat: 24.98934,
    lng: 121.31356,
    accessible: false
  },
  {
    name: "TRA Neili Station",
    nameZh: "臺鐵內壢車站",
    line: "Taiwan Railway",
    lineZh: "臺鐵",
    lat: 24.97256,
    lng: 121.25835,
    accessible: false
  },
  {
    name: "MRT A21 Huanbei Station",
    nameZh: "機場捷運 A21 環北站",
    line: "Taoyuan Airport MRT",
    lineZh: "桃園機場捷運",
    lat: 24.96717,
    lng: 121.2208,
    accessible: true
  },
  {
    name: "MRT A22 Laojie River Station",
    nameZh: "機場捷運 A22 老街溪站",
    line: "Taoyuan Airport MRT",
    lineZh: "桃園機場捷運",
    lat: 24.95858,
    lng: 121.21937,
    accessible: false
  },
  {
    name: "MRT A20 Xingnan Station",
    nameZh: "機場捷運 A20 興南站",
    line: "Taoyuan Airport MRT",
    lineZh: "桃園機場捷運",
    lat: 24.98003,
    lng: 121.21644,
    accessible: true
  },
  {
    name: "HSR Taoyuan Station (MRT A18)",
    nameZh: "高鐵桃園站（機場捷運 A18）",
    line: "High Speed Rail + Airport MRT",
    lineZh: "高鐵 + 機場捷運",
    lat: 25.01302,
    lng: 121.21487,
    accessible: true
  }
];

const districtLabels = [
  { name: "ZHONGLI", nameZh: "中壢", sub: "Transit Hub", subZh: "交通樞紐", lng: 121.22616, lat: 24.95332 },
  { name: "NEILI", nameZh: "內壢", sub: "Rail & Commute", subZh: "鐵路通勤", lng: 121.25835, lat: 24.97256 },
  { name: "YUAN ZE UNIVERSITY", nameZh: "元智大學", sub: "Campus", subZh: "校園", lng: 121.26755, lat: 24.96861 }
];

const markers = {
  transit: [],
  labels: [],
  notes: []
};

// ---------- Helper functions ----------
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Makes a round coloured dot to use as a map marker
function makeDot(color) {
  const el = document.createElement("div");
  el.style.width = "16px";
  el.style.height = "16px";
  el.style.borderRadius = "50%";
  el.style.backgroundColor = color;
  el.style.border = "2.5px solid #ffffff";
  el.style.boxShadow = "0 2px 6px rgba(0,0,0,0.4)";
  el.style.cursor = "pointer";
  return el;
}

// Distance in metres between two points on Earth (haversine formula)
function getDistance(lat1, lng1, lat2, lng2) {
  const R = 6371000; // Earth radius in metres
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Shows a short message at the top of the map
function showMessage(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.hidden = false;
  setTimeout(() => (toast.hidden = true), 3000);
}

// The "Walk / YouBike / My bike" buttons that go inside a popup
function routeButtonsHtml(lat, lng, name) {
  const data = `data-lat="${lat}" data-lng="${lng}" data-name="${escapeHtml(name)}"`;
  return `<div class="popup-route">
    <button type="button" class="route-btn" data-mode="foot" ${data}>${t("walkHere")}</button>
    <button type="button" class="route-btn youbike" data-mode="youbike" ${data}>${t("youbikeHere")}</button>
    <button type="button" class="route-btn" data-mode="bike" ${data}>${t("bikeHere")}</button>
  </div>`;
}

// ---------- Markers for accessible stops ----------
function stopName(p) {
  return lang === "zh" ? p.nameZh : p.name;
}

function stopPopupHtml(p) {
  const line = lang === "zh" ? p.lineZh : p.line;
  const access = p.accessible ? t("accessYes") : t("accessUnknown");
  return `<strong>${stopName(p)}</strong><br/>
    <span class="popup-tw">${line}</span><br/>
    <span class="${p.accessible ? "access-yes" : "access-unknown"}">${access}</span>
    ${routeButtonsHtml(p.lat, p.lng, stopName(p))}`;
}

points.forEach((pt) => {
  const popup = new maplibregl.Popup({ offset: 14 }).setHTML(stopPopupHtml(pt));
  // A bigger square train icon so stations stand out from the YouBike dots.
  // Blue = wheelchair accessible, grey = not confirmed yet
  const el = document.createElement("div");
  el.className = "station-marker" + (pt.accessible ? "" : " unknown");
  el.textContent = "🚆";
  const marker = new maplibregl.Marker({ element: el })
    .setLngLat([pt.lng, pt.lat])
    .setPopup(popup)
    .addTo(map);
  markers.transit.push(marker);
});

// ---------- Area name labels ----------
districtLabels.forEach((area) => {
  const el = document.createElement("div");
  el.className = "area-label";
  const marker = new maplibregl.Marker({ element: el, anchor: "bottom", offset: [0, -14] })
    .setLngLat([area.lng, area.lat])
    .addTo(map);
  markers.labels.push(marker);
});

function showAreaLabels() {
  markers.labels.forEach((marker, i) => {
    const area = districtLabels[i];
    marker.getElement().innerHTML = `<div class="area-name">${lang === "zh" ? area.nameZh : area.name}</div>
      <div class="area-sub">${lang === "zh" ? area.subZh : area.sub}</div>`;
  });
}

// ---------- Our own map layers ----------
// "style.load" runs when the map first loads AND every time we switch light/dark,
// because switching the map style removes the layers we added.
map.on("style.load", () => {
  addMyLayers();
});

function addMyLayers() {
  // Directions: biking parts = solid purple line, walking parts = dashed line
  map.addSource("route-source", { type: "geojson", data: routeLines });
  map.addLayer({
    id: "route-bike-layer",
    type: "line",
    source: "route-source",
    filter: ["==", ["get", "mode"], "bike"],
    layout: { "line-join": "round", "line-cap": "round" },
    paint: { "line-color": "#a855f7", "line-width": 7, "line-opacity": 0.9 }
  });
  map.addLayer({
    id: "route-walk-layer",
    type: "line",
    source: "route-source",
    filter: ["==", ["get", "mode"], "foot"],
    paint: { "line-color": "#f0abfc", "line-width": 5, "line-dasharray": [1.5, 1.5] }
  });

  // The blue line that shows where you have walked while tracking
  map.addSource("trail-source", {
    type: "geojson",
    data: { type: "Feature", geometry: { type: "LineString", coordinates: trail } }
  });
  map.addLayer({
    id: "trail-layer",
    type: "line",
    source: "trail-source",
    paint: { "line-color": "#3b82f6", "line-width": 5 }
  });

  // YouBike stations: one circle per station, coloured by bikes available now
  map.addSource("youbike-source", { type: "geojson", data: youbikeGeojson() });
  map.addLayer({
    id: "youbike-layer",
    type: "circle",
    source: "youbike-source",
    paint: {
      // red = 0 bikes, yellow = 1-2 bikes, green = 3 or more
      "circle-color": ["step", ["get", "bikes"], "#ef4444", 1, "#facc15", 3, "#22c55e"],
      // circles get bigger as you zoom in
      "circle-radius": ["interpolate", ["linear"], ["zoom"], 11, 4, 14, 8, 17, 13],
      "circle-stroke-color": "#ffffff",
      "circle-stroke-width": 2
    }
  });

  // When zoomed in, write the number of bikes inside each circle
  map.addLayer({
    id: "youbike-count",
    type: "symbol",
    source: "youbike-source",
    minzoom: 15,
    layout: {
      "text-field": ["to-string", ["get", "bikes"]],
      "text-font": ["Noto Sans Bold"],
      "text-size": 12,
      "text-allow-overlap": true
    },
    paint: { "text-color": "#111827" }
  });

  // Keep the layers hidden if their box is unticked
  setLayerVisible("youbike-layer", document.getElementById("filter-bike").checked);
  setLayerVisible("youbike-count", document.getElementById("filter-bike").checked);
}

function setLayerVisible(layerId, show) {
  if (map.getLayer(layerId)) {
    map.setLayoutProperty(layerId, "visibility", show ? "visible" : "none");
  }
}

// On small phone screens, start with the legend closed (tap "Legend" to open it)
if (window.innerWidth < 820) {
  document.querySelector(".map-legend").open = false;
}

// ---------- Light / dark map button ----------
let mapIsDark = true;
document.getElementById("map-style-btn").addEventListener("click", () => {
  mapIsDark = !mapIsDark;
  // diff: false = load the new style fully, so "style.load" runs and our layers come back
  map.setStyle(mapIsDark ? MAP_STYLES.dark : MAP_STYLES.light, { diff: false });
  showMapStyleButton();
});

function showMapStyleButton() {
  document.getElementById("map-style-btn").textContent = mapIsDark ? t("lightMap") : t("darkMap");
}

// =====================================================
// YOUBIKE STATIONS (live data)
// Official YouBike 2.0 feed. It has every city, so we keep only
// Taoyuan (area_code "07"). "available_spaces" = bikes you can rent,
// "empty_spaces" = empty docks to return a bike.
// =====================================================
const YOUBIKE_URL = "https://apis.youbike.com.tw/json/station-yb2.json";
let youbikeStations = [];
let youbikeState = "loading"; // "loading", "ok" or "error"
let youbikeTime = "";

function youbikeGeojson() {
  return {
    type: "FeatureCollection",
    features: youbikeStations.map((s) => ({
      type: "Feature",
      properties: { id: s.id, bikes: s.bikes },
      geometry: { type: "Point", coordinates: [s.lng, s.lat] }
    }))
  };
}

async function loadYouBike() {
  youbikeState = "loading";
  showYoubikeStatus();
  try {
    const response = await fetch(YOUBIKE_URL);
    const data = await response.json();

    youbikeStations = data
      .filter((s) => s.area_code === "07" && s.status === 1)
      .map((s) => ({
        id: s.station_no,
        nameEn: s.name_en,
        nameTw: s.name_tw,
        districtEn: s.district_en,
        districtTw: s.district_tw,
        lat: parseFloat(s.lat),
        lng: parseFloat(s.lng),
        bikes: s.available_spaces,
        docks: s.empty_spaces,
        updated: s.updated_at
      }));

    if (map.getSource("youbike-source")) {
      map.getSource("youbike-source").setData(youbikeGeojson());
    }

    youbikeState = "ok";
    youbikeTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    document.getElementById("stat-bike-count").textContent = youbikeStations.length;
    if (lastPos !== null) showNearest(lastPos.lat, lastPos.lng);
  } catch (error) {
    youbikeState = "error";
  }
  showYoubikeStatus();
}

function showYoubikeStatus() {
  const status = document.getElementById("youbike-status");
  if (youbikeState === "loading") status.textContent = t("ybLoading");
  if (youbikeState === "ok") status.textContent = t("ybLoaded", { n: youbikeStations.length, time: youbikeTime });
  if (youbikeState === "error") status.textContent = t("ybError");
}

function stationName(s) {
  return lang === "zh" ? s.nameTw : s.nameEn;
}

function stationPopupHtml(s) {
  const otherName = lang === "zh" ? s.nameEn : s.nameTw;
  const district = lang === "zh" ? s.districtTw : s.districtEn;
  return `<strong>${escapeHtml(stationName(s))}</strong><br/>
    <span class="popup-tw">${escapeHtml(otherName)} · ${escapeHtml(district)}</span>
    <div class="popup-counts">
      <div><b>${s.bikes}</b>${t("popupBikes")}</div>
      <div><b>${s.docks}</b>${t("popupDocks")}</div>
    </div>
    <span class="popup-tw">${t("popupUpdated", { time: escapeHtml(s.updated.slice(11, 16)) })}</span>
    ${routeButtonsHtml(s.lat, s.lng, stationName(s))}`;
}

function openStationPopup(s) {
  new maplibregl.Popup({ offset: 10 })
    .setLngLat([s.lng, s.lat])
    .setHTML(stationPopupHtml(s))
    .addTo(map);
}

// Tap a station to see how many bikes and docks it has
map.on("click", "youbike-layer", (e) => {
  if (document.getElementById("note-pin").checked) return; // picking a note spot instead
  const id = e.features[0].properties.id;
  const s = youbikeStations.find((x) => x.id === id);
  if (s) openStationPopup(s);
});

map.on("mouseenter", "youbike-layer", () => (map.getCanvas().style.cursor = "pointer"));
map.on("mouseleave", "youbike-layer", () => (map.getCanvas().style.cursor = ""));

document.getElementById("youbike-refresh").addEventListener("click", loadYouBike);

// ---------- Layer toggles ----------
document.getElementById("filter-bike").addEventListener("change", (e) => {
  setLayerVisible("youbike-layer", e.target.checked);
  setLayerVisible("youbike-count", e.target.checked);
});

document.getElementById("filter-transit").addEventListener("change", (e) => {
  markers.transit.forEach((m) => (e.target.checked ? m.addTo(map) : m.remove()));
});

document.getElementById("filter-notes").addEventListener("change", (e) => {
  markers.notes.forEach((m) => (e.target.checked ? m.addTo(map) : m.remove()));
});


// ---------- Quick jump buttons ----------
document.querySelectorAll(".chip-btn[data-lat]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById("follow-me").checked = false;
    const lat = parseFloat(btn.dataset.lat);
    const lng = parseFloat(btn.dataset.lng);
    map.flyTo({ center: [lng, lat], zoom: 15 });
  });
});

document.getElementById("show-all-btn").addEventListener("click", () => {
  document.getElementById("follow-me").checked = false;
  map.flyTo({ center: [121.25, 24.95], zoom: 11 });
});

// =====================================================
// SEARCH (works like a map app)
// - Suggestions show up while you type (Photon, a free OpenStreetMap search)
// - Places closer to you (or to the map centre) come first
// - Type a kind of place ("convenience store", "咖啡") or tap a button
//   to see the closest ones, nearest first
// =====================================================
const PHOTON = "https://photon.komoot.io";
const TAOYUAN_BOX = "121.0,24.75,121.45,25.15";

// Kinds of places. "tag" is the OpenStreetMap type, "words" are what people might type.
// chip: true = it also gets a quick button under the search box.
const CATEGORIES = [
  { tag: "shop:convenience", icon: "🏪", en: "Convenience stores", zh: "便利商店", chip: true,
    words: ["convenience", "conveni", "7-11", "7-eleven", "711", "seven eleven", "familymart", "family mart", "hi-life", "ok mart", "便利", "超商", "全家", "萊爾富", "小七"] },
  { tag: "amenity:cafe", icon: "☕", en: "Cafés", zh: "咖啡廳", chip: true,
    words: ["cafe", "café", "coffee", "咖啡", "starbucks", "louisa"] },
  { tag: "amenity:fast_food", icon: "🍔", en: "Fast food", zh: "速食", chip: false,
    words: ["fast food", "mcdonald", "burger", "kfc", "速食", "麥當勞"] },
  { tag: "amenity:restaurant", icon: "🍜", en: "Restaurants", zh: "餐廳", chip: true,
    words: ["restaurant", "food", "餐廳", "美食"] },
  { tag: "shop:supermarket", icon: "🛒", en: "Supermarkets", zh: "超市", chip: true,
    words: ["supermarket", "grocery", "pxmart", "carrefour", "超市", "全聯", "家樂福"] },
  { tag: "amenity:pharmacy", icon: "💊", en: "Pharmacies", zh: "藥局", chip: true,
    words: ["pharmacy", "drugstore", "medicine", "藥局", "藥房"] },
  { tag: "amenity:hospital", icon: "🏥", en: "Hospitals", zh: "醫院", chip: true,
    words: ["hospital", "醫院"] },
  { tag: "amenity:clinic", icon: "🩺", en: "Clinics", zh: "診所", chip: false,
    words: ["clinic", "doctor", "診所"] },
  { tag: "amenity:bank", icon: "🏦", en: "Banks", zh: "銀行", chip: false,
    words: ["bank", "銀行"] },
  { tag: "amenity:parking", icon: "🅿️", en: "Parking", zh: "停車場", chip: false,
    words: ["parking", "停車"] }
];

let knownPos = null;      // your position from a one-time location check (not tracking)
let searchMarker = null;  // red pin on the place you picked
let nearbyPins = [];      // numbered pins for "closest" results
let typingTimer = null;   // waits until you stop typing
let activeCategory = null; // the "near me" button that is switched on (null = none)
let searchCount = 0;      // so an old, slow answer can't replace a newer one

function categoryName(cat) {
  return lang === "zh" ? cat.zh : cat.en;
}

// ---------- Typo help ----------
// How many single-letter mistakes turn word a into word b: an extra letter, a missing letter,
// a wrong letter, or two letters swapped ("toayuan" -> "taoyuan" = 1).
// This is the "Damerau-Levenshtein distance". d[i][j] = mistakes between the first i letters of a
// and the first j letters of b.
function editDistance(a, b) {
  const d = [];
  for (let i = 0; i <= a.length; i++) {
    d.push([i]);
    for (let j = 1; j <= b.length; j++) d[i].push(i === 0 ? j : 0);
  }
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const change = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + change);
      // two letters next to each other swapped
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

// ---------- Spell check ----------
// A list of real words from place names around here (YouBike stations, train stations,
// districts). A typed word that is not in the list gets swapped for the closest real word,
// e.g. "toayuan station" -> "taoyuan station".
const COMMON_WORDS = ["taoyuan", "zhongli", "neili", "pingzhen", "bade", "guishan", "luzhu", "dayuan",
  "yangmei", "longtan", "daxi", "station", "university", "hospital", "school", "market", "night",
  "park", "road", "street", "temple", "airport", "department", "store", "library", "stadium"];

function spellingWords() {
  const words = new Set(COMMON_WORDS);
  youbikeStations.forEach((s) => wordsOf(s.nameEn).forEach((w) => words.add(w)));
  points.forEach((p) => wordsOf(p.name).forEach((w) => words.add(w)));
  CATEGORIES.forEach((cat) => cat.words.forEach((w) => wordsOf(w).forEach((x) => words.add(x))));
  return words;
}

function correctSpelling(query) {
  const known = spellingWords();
  return wordsOf(query)
    .map((typed) => {
      // only fix longer English words that we don't know
      if (typed.length < 5 || known.has(typed) || !/^[a-z]+$/.test(typed)) return typed;
      const allowed = typed.length >= 8 ? 2 : 1;
      let best = typed;
      let bestDistance = allowed + 1;
      known.forEach((word) => {
        const distance = editDistance(typed, word);
        if (distance < bestDistance) {
          best = word;
          bestDistance = distance;
        }
      });
      return best;
    })
    .join(" ");
}

// true if what you typed is the start of a word ("conv" -> "convenience"),
// or, when allowTypos is true, nearly the word ("convinience", "pharmcy", "cofee")
function nearlyMatches(typed, word, allowTypos) {
  if (typed.length >= 2 && word.startsWith(typed)) return true;
  if (!allowTypos || typed.length < 5) return false; // short words: too easy to guess wrong
  const allowed = typed.length >= 8 ? 2 : 1; // longer words may have more typos
  return (
    editDistance(typed, word) <= allowed ||
    editDistance(typed, word.slice(0, typed.length)) <= allowed
  );
}

// Splits text into lowercase words: "Zhongli Central Park" -> ["zhongli", "central", "park"]
function wordsOf(text) {
  return text.toLowerCase().split(/[^a-z0-9\u4e00-\u9fff]+/).filter((w) => w !== "");
}

// true if every word you typed matches some word in the name
// (allowTypos = also accept small spelling mistakes)
function nameMatches(query, name, allowTypos) {
  if (name.toLowerCase().includes(query.toLowerCase())) return true;
  const typedWords = wordsOf(query);
  const nameWords = wordsOf(name);
  if (typedWords.length === 0) return false;
  return typedWords.every((tw) => nameWords.some((nw) => nearlyMatches(tw, nw, allowTypos)));
}

// Finds a kind of place in what you typed, even with a typo:
// "convenience store", "convinience", "pharmcy", "咖啡" -> that kind of place
// (the guess only uses the FIRST word, so "zhongli central park" is not "parking")
function findCategory(text) {
  const lower = text.toLowerCase();
  const firstWord = wordsOf(text)[0] || "";
  return (
    CATEGORIES.find((cat) =>
      cat.words.some((word) => lower.includes(word) || nearlyMatches(firstWord, word, true))
    ) || null
  );
}

// ---------- Recent searches (saved in this browser) ----------
let recentSearches = JSON.parse(localStorage.getItem("recentSearches") || "[]");

function saveRecent(item) {
  // Put it first, remove the same one from further down, keep 6
  recentSearches = recentSearches.filter((r) => r.name !== item.name);
  recentSearches.unshift(item);
  recentSearches = recentSearches.slice(0, 6);
  localStorage.setItem("recentSearches", JSON.stringify(recentSearches));
}

// Turns a saved recent search back into a row for the list
function recentRow(item) {
  return {
    icon: "🕘",
    name: item.name,
    detail: t("recent") + (item.detail ? " · " + item.detail : ""),
    save: item,
    onClick: () => openRecent(item)
  };
}

function openRecent(item) {
  if (item.kind === "category") {
    const cat = CATEGORIES.find((c) => c.tag === item.tag);
    if (cat) showNearby(cat);
  } else if (item.kind === "station") {
    const st = youbikeStations.find((x) => x.id === item.id);
    if (st) {
      map.flyTo({ center: [st.lng, st.lat], zoom: 17 });
      openStationPopup(st);
    }
  } else {
    showSearchPlace(item.lat, item.lng, item.name, item.detail);
  }
}

// When you tap the empty search box, show your recent searches
function showRecentSearches() {
  if (recentSearches.length === 0) return;
  showSearchRows(recentSearches.map(recentRow));
  setSearchStatus(t("recentTitle"));
}

// Where "near" means: your position if we know it, otherwise the middle of the map
function searchCentre() {
  if (lastPos !== null) return { lat: lastPos.lat, lng: lastPos.lng, isYou: true };
  if (knownPos !== null) return { lat: knownPos.lat, lng: knownPos.lng, isYou: true };
  const c = map.getCenter();
  return { lat: c.lat, lng: c.lng, isYou: false };
}

function formatMeters(m) {
  return m < 1000 ? Math.round(m) + " m" : (m / 1000).toFixed(1) + " km";
}

// Quick buttons under the search box (made from CATEGORIES)
function showCategoryChips() {
  const box = document.getElementById("category-chips");
  box.innerHTML = "";
  CATEGORIES.filter((cat) => cat.chip).forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = cat === activeCategory ? "cat-chip active" : "cat-chip";
    btn.textContent = cat.icon + " " + categoryName(cat);
    btn.addEventListener("click", () => {
      // Tapping the button that is already on turns it off
      if (cat === activeCategory) {
        clearSearch();
      } else {
        showNearby(cat);
      }
    });
    box.appendChild(btn);
  });
}

// Suggestions while you type (waits 0.25 s after your last key).
// One Chinese character is enough; English needs 2 letters.
document.getElementById("search-input").addEventListener("input", (e) => {
  clearTimeout(typingTimer);
  const query = e.target.value.trim();
  const isChinese = /[\u4e00-\u9fff]/.test(query);
  if (query.length === 0) {
    clearSearchResults();
    showRecentSearches();
    return;
  }
  if (query.length < 2 && !isChinese) {
    clearSearchResults();
    return;
  }
  typingTimer = setTimeout(() => runSearch(query), 250);
});

// Tapping the empty box shows recent searches.
// On a phone the map gets smaller while you type, so the list fits above the keyboard.
document.getElementById("search-input").addEventListener("focus", (e) => {
  document.body.classList.add("typing");
  if (e.target.value.trim() === "") showRecentSearches();
});

document.getElementById("search-input").addEventListener("blur", () => {
  // wait a moment so a tap on a suggestion still counts
  setTimeout(() => document.body.classList.remove("typing"), 300);
});

// Pressing Enter or 🔍 picks the first suggestion (or searches if there is none yet)
document.getElementById("search-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearTimeout(typingTimer);
  const query = document.getElementById("search-input").value.trim();
  if (query === "") return;
  await runSearch(query);
  const first = document.querySelector("#search-results li");
  if (first) first.click();
  document.getElementById("search-input").blur(); // closes the phone keyboard
});

function clearSearchResults() {
  document.getElementById("search-results").innerHTML = "";
  document.getElementById("search-status").hidden = true;
  updateClearButton();
}

// Removes everything the search put on the page and the map
function clearSearch() {
  clearTimeout(typingTimer);
  searchCount++; // ignore any search that is still loading
  document.getElementById("search-input").value = "";
  nearbyPins.forEach((m) => m.remove());
  nearbyPins = [];
  if (searchMarker !== null) searchMarker.remove();
  searchMarker = null;
  activeCategory = null;
  showCategoryChips();
  clearSearchResults();
}

// The ✕ Clear button only shows when there is something to clear
function updateClearButton() {
  const hasStuff =
    document.getElementById("search-results").children.length > 0 ||
    nearbyPins.length > 0 ||
    searchMarker !== null ||
    document.getElementById("search-input").value !== "";
  document.getElementById("search-clear-btn").hidden = !hasStuff;
}

document.getElementById("search-clear-btn").addEventListener("click", clearSearch);

function setSearchStatus(text) {
  const status = document.getElementById("search-status");
  status.hidden = false;
  status.textContent = text;
}

// Gets JSON from a web address. If the first try fails (bad signal on the move), try once more.
async function fetchJson(url) {
  try {
    const response = await fetch(url);
    return await response.json();
  } catch (error) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const response = await fetch(url);
    return await response.json();
  }
}

async function runSearch(typedQuery) {
  const myCount = ++searchCount;
  const centre = searchCentre();
  setSearchStatus(t("searching"));

  // Fix spelling mistakes first ("toayuan" -> "taoyuan"). Chinese text is left as it is.
  const corrected = correctSpelling(typedQuery);
  const wasCorrected = /[a-z]/i.test(typedQuery) && corrected !== wordsOf(typedQuery).join(" ");
  const query = wasCorrected ? corrected : typedQuery;

  // Build the new list first, then swap it in, so the list doesn't flicker
  const rows = [];

  // 0. Recent searches that match what you typed
  recentSearches
    .filter((r) => nameMatches(query, r.name, true))
    .slice(0, 2)
    .forEach((r) => rows.push(recentRow(r)));

  // 0b. Our train, MRT and HSR stations (best name match first)
  points
    .filter((p) => nameMatches(query, p.name, true) || p.nameZh.includes(typedQuery))
    .sort((a, b) => wordsOf(a.name).length - wordsOf(b.name).length)
    .slice(0, 2)
    .forEach((p) => {
      const meters = getDistance(centre.lat, centre.lng, p.lat, p.lng);
      rows.push({
        icon: "🚆",
        name: stopName(p),
        detail: formatMeters(meters) + " · " + (p.accessible ? t("accessYes") : (lang === "zh" ? p.lineZh : p.line)),
        save: { kind: "place", name: stopName(p), detail: lang === "zh" ? p.lineZh : p.line, lat: p.lat, lng: p.lng },
        onClick: () => {
          map.flyTo({ center: [p.lng, p.lat], zoom: 16 });
          new maplibregl.Popup({ offset: 14 }).setLngLat([p.lng, p.lat]).setHTML(stopPopupHtml(p)).addTo(map);
        }
      });
    });

  // 1. A kind of place? Offer "Convenience stores near you"
  const cat = findCategory(query);
  if (cat !== null) {
    rows.push({
      icon: "🔎",
      name: t(centre.isYou ? "nearbyTitle" : "nearbyTitleMap", { name: categoryName(cat) }),
      detail: t("nearbyTap"),
      save: { kind: "category", tag: cat.tag, name: cat.icon + " " + categoryName(cat), detail: "" },
      onClick: () => showNearby(cat)
    });
  }

  // 2. YouBike stations with that name (closest first).
  //    Exact matches go here; ones with a typo are added after the places (step 4).
  const exactStations = youbikeStations.filter((s) => nameMatches(query, s.nameEn, false) || s.nameTw.includes(query));
  const typoStations = youbikeStations.filter((s) => !exactStations.includes(s) && nameMatches(query, s.nameEn, true));
  addStationRows(rows, exactStations, centre);

  // 3. Places and addresses from Photon, nearer ones ranked higher
  try {
    const photonUrl = (text) =>
      `${PHOTON}/api/?q=${encodeURIComponent(text)}&limit=6&bbox=${TAOYUAN_BOX}` +
      `&lat=${centre.lat}&lon=${centre.lng}` + (lang === "en" ? "&lang=en" : "");
    let data = await fetchJson(photonUrl(query));
    // The spelling fix found nothing? Then try exactly what was typed
    if (wasCorrected && data.features.length === 0) data = await fetchJson(photonUrl(typedQuery));
    if (myCount !== searchCount) return; // a newer search has started

    data.features.forEach((f) => {
      const place = photonPlace(f);
      const meters = getDistance(centre.lat, centre.lng, place.lat, place.lng);
      // Typed a kind of place? Then skip far-away places that only share the name
      if (cat !== null && meters > 3000) return;
      rows.push({
        icon: "📍",
        name: place.name,
        detail: formatMeters(meters) + (place.address ? " · " + place.address : ""),
        save: { kind: "place", name: place.name, detail: place.address, lat: place.lat, lng: place.lng },
        onClick: () => showSearchPlace(place.lat, place.lng, place.name, place.address)
      });
    });
  } catch (error) {
    if (myCount !== searchCount) return;
    if (rows.length === 0) {
      showSearchRows([]);
      setSearchStatus(t("searchError"));
      return;
    }
  }

  // 4. YouBike stations that match with a small typo
  addStationRows(rows, typoStations, centre);

  showSearchRows(rows);
  if (rows.length === 0) {
    setSearchStatus(t("searchNone"));
  } else if (wasCorrected) {
    setSearchStatus(t("showingFor", { q: corrected }));
  } else {
    setSearchStatus(t("searchCredit"));
  }
}

// Adds up to 3 YouBike stations to the list, closest first
function addStationRows(rows, stations, centre) {
  stations
    .map((s) => ({ s: s, meters: getDistance(centre.lat, centre.lng, s.lat, s.lng) }))
    .sort((a, b) => a.meters - b.meters)
    .slice(0, 3)
    .forEach((item) => {
      rows.push({
        icon: "🚲",
        name: stationName(item.s),
        detail: formatMeters(item.meters) + " · " + t("bikesDocks", { bikes: item.s.bikes, docks: item.s.docks }),
        save: { kind: "station", id: item.s.id, name: stationName(item.s), detail: "YouBike" },
        onClick: () => {
          map.flyTo({ center: [item.s.lng, item.s.lat], zoom: 17 });
          openStationPopup(item.s);
        }
      });
    });
}

// Turns one Photon result into { name, address, lat, lng }
function photonPlace(f) {
  const p = f.properties;
  const street = [p.street, p.housenumber].filter(Boolean).join(" ");
  const name = p.name || street || p.district || p.city || "?";
  const address = [p.name ? street : "", p.district, p.city].filter(Boolean).join(", ");
  return { name: name, address: address, lat: f.geometry.coordinates[1], lng: f.geometry.coordinates[0] };
}

// Shows the closest places of one kind, nearest first, with numbered pins on the map
function showNearby(cat) {
  activeCategory = cat;
  showCategoryChips(); // highlight the button that is now on
  // Ask for your location once (a better "near you"); if not allowed, use the map centre
  if (lastPos === null && knownPos === null && navigator.geolocation) {
    setSearchStatus(t("trackFinding"));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        knownPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        placeMeMarker(knownPos.lat, knownPos.lng);
        loadNearby(cat);
      },
      () => loadNearby(cat),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  } else {
    loadNearby(cat);
  }
}

async function loadNearby(cat) {
  const myCount = ++searchCount;
  const centre = searchCentre();
  setSearchStatus(t("searching"));

  try {
    const url = `${PHOTON}/reverse?lat=${centre.lat}&lon=${centre.lng}&radius=2&limit=10&osm_tag=${cat.tag}`;
    const data = await fetchJson(url);
    if (myCount !== searchCount) return;

    const places = data.features
      .map((f) => {
        const place = photonPlace(f);
        place.meters = getDistance(centre.lat, centre.lng, place.lat, place.lng);
        return place;
      })
      .sort((a, b) => a.meters - b.meters);

    // Remove the old numbered pins and add new ones
    nearbyPins.forEach((m) => m.remove());
    nearbyPins = [];

    const rows = places.map((place, i) => {
      const walkMin = Math.max(1, Math.round((place.meters / 1000 / 5) * 60));
      const el = document.createElement("div");
      el.className = "nearby-pin";
      el.textContent = i + 1;
      el.addEventListener("click", () => showSearchPlace(place.lat, place.lng, place.name, place.address));
      nearbyPins.push(new maplibregl.Marker({ element: el }).setLngLat([place.lng, place.lat]).addTo(map));

      return {
        icon: `<b class="result-num">${i + 1}</b>`,
        name: place.name,
        detail: `${formatMeters(place.meters)} · 🚶 ${walkMin} min` + (place.address ? " · " + place.address : ""),
        save: { kind: "place", name: place.name, detail: place.address, lat: place.lat, lng: place.lng },
        onClick: () => showSearchPlace(place.lat, place.lng, place.name, place.address)
      };
    });

    showSearchRows(rows);
    if (places.length === 0) {
      setSearchStatus(t("nearbyNone", { name: categoryName(cat) }));
      return;
    }
    setSearchStatus(t(centre.isYou ? "nearbyFound" : "nearbyFoundMap", { n: places.length, name: categoryName(cat) }));

    // Zoom so you and all the pins fit
    const bounds = new maplibregl.LngLatBounds();
    bounds.extend([centre.lng, centre.lat]);
    places.forEach((place) => bounds.extend([place.lng, place.lat]));
    document.getElementById("follow-me").checked = false;
    map.fitBounds(bounds, { padding: 60, maxZoom: 17 });
  } catch (error) {
    if (myCount !== searchCount) return;
    setSearchStatus(t("searchError"));
  }
}

// Puts the rows into the results list
function showSearchRows(rows) {
  const list = document.getElementById("search-results");
  list.innerHTML = "";
  rows.forEach((row) => {
    const li = document.createElement("li");
    // row.icon is our own emoji or number, never text from the internet
    li.innerHTML = `<span class="result-icon">${row.icon}</span>
      <span class="result-text">${escapeHtml(row.name)}<small>${escapeHtml(row.detail)}</small></span>`;
    li.addEventListener("click", () => {
      document.getElementById("follow-me").checked = false;
      if (row.save) saveRecent(row.save);
      row.onClick();
    });
    list.appendChild(li);
  });
  updateClearButton();
}

// Puts a red pin on the place, with Walk / YouBike / My bike buttons
function showSearchPlace(lat, lng, name, address) {
  if (searchMarker !== null) searchMarker.remove();
  const popup = new maplibregl.Popup({ offset: 30 }).setHTML(
    `<strong>${escapeHtml(name)}</strong><br/><span class="popup-tw">${escapeHtml(address)}</span>
    ${routeButtonsHtml(lat, lng, name)}`
  );
  searchMarker = new maplibregl.Marker({ color: "#ef4444" }).setLngLat([lng, lat]).setPopup(popup).addTo(map);
  map.flyTo({ center: [lng, lat], zoom: 17 });
  searchMarker.togglePopup();
  updateClearButton();
}

// =====================================================
// LIVE LOCATION TRACKING
// Uses the phone's GPS through navigator.geolocation.
// Only works on https:// pages (GitHub Pages is https).
// =====================================================
let watchId = null;     // id of the running GPS watch (null = not tracking)
let myMarker = null;    // the blue "you are here" dot
let lastPos = null;     // last position we got
let trail = [];         // list of [lng, lat] for the blue trail line
let tripMeters = 0;     // total distance travelled
let startTime = null;
let trackStatusKey = "trackHint"; // which message the status line shows

const trackBtn = document.getElementById("track-btn");

function setTrackStatus(key) {
  trackStatusKey = key;
  document.getElementById("track-status").textContent = t(key);
}

function showTrackButton() {
  trackBtn.textContent = watchId === null ? t("trackStart") : t("trackStop");
}

trackBtn.addEventListener("click", () => {
  if (watchId === null) {
    startTracking();
  } else {
    stopTracking();
  }
});

function startTracking() {
  if (!navigator.geolocation) {
    setTrackStatus("trackNoSupport");
    return;
  }

  setTrackStatus("trackFinding");
  if (startTime === null) startTime = Date.now();

  // watchPosition keeps giving us new positions as the phone moves
  watchId = navigator.geolocation.watchPosition(onNewPosition, onLocationError, {
    enableHighAccuracy: true
  });

  showTrackButton();
  trackBtn.classList.add("active");
  document.getElementById("follow-me").checked = true;
  document.getElementById("track-info").hidden = false;
}

function stopTracking() {
  navigator.geolocation.clearWatch(watchId);
  watchId = null;
  showTrackButton();
  trackBtn.classList.remove("active");
  setTrackStatus("trackStopped");

  // Save the trip to My Impact if you moved at least 100 m
  if (tripMeters >= 100) {
    const km = tripMeters / 1000;
    addTrip(km);
    showMessage(t("tripSaved", { km: km.toFixed(2) }));
    resetTrip();
  }
}

// Puts the blue "you are here" dot on the map (or moves it)
function placeMeMarker(lat, lng) {
  if (myMarker === null) {
    const el = document.createElement("div");
    el.className = "me-marker";
    myMarker = new maplibregl.Marker({ element: el }).setLngLat([lng, lat]).addTo(map);
  } else {
    myMarker.setLngLat([lng, lat]);
  }
}

function onNewPosition(position) {
  const lat = position.coords.latitude;
  const lng = position.coords.longitude;
  const accuracy = position.coords.accuracy; // in metres
  const speed = position.coords.speed;       // metres per second (can be null)

  if (trackStatusKey !== "trackLive") {
    // First position: zoom in on you
    map.flyTo({ center: [lng, lat], zoom: 16 });
    setTrackStatus("trackLive");
  } else if (document.getElementById("follow-me").checked) {
    map.easeTo({ center: [lng, lat] });
  }
  placeMeMarker(lat, lng);

  // Add to the trip distance. Small moves (under 5 m) are GPS wobble, so skip them.
  if (lastPos !== null) {
    const step = getDistance(lastPos.lat, lastPos.lng, lat, lng);
    if (step < 5) return;
    tripMeters += step;
  }
  lastPos = { lat: lat, lng: lng };
  trail.push([lng, lat]);
  drawTrail();

  // Update the info panel
  const minutes = Math.round((Date.now() - startTime) / 60000);
  document.getElementById("info-accuracy").textContent = "± " + Math.round(accuracy) + " m";
  document.getElementById("info-speed").textContent =
    speed === null ? "–" : (speed * 3.6).toFixed(1) + " km/h";
  document.getElementById("info-distance").textContent = (tripMeters / 1000).toFixed(2) + " km";
  document.getElementById("info-time").textContent = minutes + " min";

  showNearest(lat, lng);
}

function onLocationError(error) {
  if (error.code === 1) {
    setTrackStatus("trackDenied");
    if (watchId !== null) stopTracking();
    setTrackStatus("trackDenied");
  } else {
    setTrackStatus("trackNoGps");
  }
}

function drawTrail() {
  if (map.getSource("trail-source")) {
    map.getSource("trail-source").setData({
      type: "Feature",
      geometry: { type: "LineString", coordinates: trail }
    });
  }
}

// Shows the closest YouBike stations that have bikes, and the closest accessible stop
function showNearest(lat, lng) {
  const box = document.getElementById("nearest-box");
  box.innerHTML = "";

  // YouBike stations with at least 1 bike, closest first
  const bikes = youbikeStations
    .filter((s) => s.bikes > 0)
    .map((s) => ({ place: s, name: stationName(s), meters: getDistance(lat, lng, s.lat, s.lng) }));
  bikes.sort((a, b) => a.meters - b.meters);

  // Accessible stops, closest first
  const stops = points.map((p) => ({ place: p, name: stopName(p), meters: getDistance(lat, lng, p.lat, p.lng) }));
  stops.sort((a, b) => a.meters - b.meters);

  addTitle(box, t("nearestBikes"));
  if (bikes.length === 0) addTitle(box, t("nearestLoading"));
  bikes.slice(0, 3).forEach((item) => {
    addNearestRow(box, item, "dot-bike", t("bikesDocks", { bikes: item.place.bikes, docks: item.place.docks }));
  });

  addTitle(box, t("nearestStop"));
  const closest = stops[0].place;
  addNearestRow(box, stops[0], closest.accessible ? "dot-transit" : "dot-unknown",
    closest.accessible ? t("accessYes") : t("accessUnknown"));
}

function addTitle(box, text) {
  const title = document.createElement("b");
  title.className = "nearest-title";
  title.textContent = text;
  box.appendChild(title);
}

function addNearestRow(box, item, dotClass, extra) {
  const place = item.place;
  const km = item.meters / 1000;
  const walkMin = Math.max(1, Math.round((km / 5) * 60)); // walking ~5 km/h

  const row = document.createElement("div");
  row.className = "nearest-item";
  row.innerHTML = `<span class="dot ${dotClass}"></span>
    <span class="nearest-name">${escapeHtml(item.name)}<small>${extra}</small></span>
    <span class="nearest-dist">${km.toFixed(2)} km<small>🚶 ${walkMin} min</small></span>`;

  // Tap the row to fly the map there and open its popup
  row.addEventListener("click", () => {
    document.getElementById("follow-me").checked = false;
    map.flyTo({ center: [place.lng, place.lat], zoom: 17 });
    if (place.bikes !== undefined) {
      openStationPopup(place);
    } else {
      new maplibregl.Popup({ offset: 14 }).setLngLat([place.lng, place.lat]).setHTML(stopPopupHtml(place)).addTo(map);
    }
  });
  box.appendChild(row);
}

// Stop following you when you drag the map yourself
map.on("dragstart", () => {
  document.getElementById("follow-me").checked = false;
});

function resetTrip() {
  tripMeters = 0;
  startTime = Date.now();
  trail = lastPos ? [[lastPos.lng, lastPos.lat]] : [];
  drawTrail();
  document.getElementById("info-distance").textContent = "0.00 km";
  document.getElementById("info-time").textContent = "0 min";
}

document.getElementById("reset-trip-btn").addEventListener("click", () => {
  resetTrip();
  showMessage(t("tripReset"));
});

// Copies your tracked distance into the CO2 calculator
document.getElementById("use-trip-btn").addEventListener("click", () => {
  const km = Math.max(0.1, (tripMeters / 1000).toFixed(1));
  document.getElementById("distance-km").value = km;
  calculate();
  showMessage(t("calcSetTo", { km: km }));
});

// =====================================================
// DIRECTIONS
// Free route service from OpenStreetMap.
// "foot" = walking route, "bike" = bike route.
// "youbike" = walk to the nearest station with bikes, ride,
//             park at the station with empty docks closest to where
//             you are going, then walk the rest.
// =====================================================
let routeLines = { type: "FeatureCollection", features: [] };
let routeInfo = null; // { name, lat, lng, legs: [ { mode, to, km, min } ] }
let routePins = [];   // the pickup / drop-off markers

// Every "Walk / YouBike / My bike" button in any popup comes here
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".route-btn");
  if (!btn) return;
  const dest = { lat: parseFloat(btn.dataset.lat), lng: parseFloat(btn.dataset.lng) };
  startRoute(dest, btn.dataset.name, btn.dataset.mode);
});

function startRoute(dest, name, mode) {
  // If we already know where you are, use that. If not, ask the phone once.
  if (lastPos !== null) {
    getRoute(lastPos, dest, name, mode);
    return;
  }
  showMessage(t("trackFinding"));
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const from = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      placeMeMarker(from.lat, from.lng);
      getRoute(from, dest, name, mode);
    },
    () => showMessage(t("routeNeedLocation")),
    { enableHighAccuracy: true }
  );
}

// Asks the route service for one part of the trip
async function getLeg(from, to, mode) {
  const url =
    `https://routing.openstreetmap.de/routed-${mode}/route/v1/driving/` +
    `${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`;
  const response = await fetch(url);
  const data = await response.json();
  const route = data.routes[0];
  return {
    mode: mode,
    geometry: route.geometry,
    km: route.distance / 1000,
    min: route.duration / 60
  };
}

// The 3 closest YouBike stations (in a straight line) that have bikes ("bikes") or empty docks ("docks")
function closeStations(place, need) {
  const list = youbikeStations
    .filter((s) => (need === "bikes" ? s.bikes > 0 : s.docks > 0))
    .map((s) => ({ station: s, meters: getDistance(place.lat, place.lng, s.lat, s.lng) }));
  list.sort((a, b) => a.meters - b.meters);
  return list.slice(0, 3).map((item) => item.station);
}

// Of those 3 stations, pick the one with the SHORTEST WALK.
// (A station can look close but be across a railway or river, so the real walk is long.)
// Returns { station, walk } where walk is the walking part of the trip.
async function bestStationByWalk(place, need) {
  const stations = closeStations(place, need);
  let best = null;
  for (const station of stations) {
    // Walk from you to the pickup, or from the drop-off to where you are going
    const walk = need === "bikes" ? await getLeg(place, station, "foot") : await getLeg(station, place, "foot");
    if (best === null || walk.km < best.walk.km) {
      best = { station: station, walk: walk };
    }
  }
  return best;
}

async function getRoute(from, dest, name, mode) {
  showMessage(t("routeLoading"));
  try {
    let legs = [];

    if (mode === "youbike") {
      const pickup = await bestStationByWalk(from, "bikes"); // where you take a bike
      const dropoff = await bestStationByWalk(dest, "docks"); // where you return it

      if (pickup === null || dropoff === null || pickup.station === dropoff.station) {
        // No useful YouBike trip (data not loaded, or it is the same station): just walk
        showMessage(t("youbikeJustWalk"));
        const walk = await getLeg(from, dest, "foot");
        walk.to = null;
        legs = [walk];
      } else {
        const walk1 = pickup.walk;
        walk1.to = pickup.station;
        const ride = await getLeg(pickup.station, dropoff.station, "bike");
        ride.to = dropoff.station;
        const walk2 = dropoff.walk;
        walk2.to = null;
        // Skip a walking part if it is tiny (you are already at the station)
        legs = [walk1, ride, walk2].filter((leg) => leg.mode === "bike" || leg.km > 0.03);
      }
    } else {
      const leg = await getLeg(from, dest, mode);
      leg.to = null;
      legs = [leg];
    }

    routeInfo = { name: name, lat: dest.lat, lng: dest.lng, legs: legs };
    drawRoute();
    showRouteCard();

    // Zoom the map so the whole route fits
    const bounds = new maplibregl.LngLatBounds();
    legs.forEach((leg) => leg.geometry.coordinates.forEach((c) => bounds.extend(c)));
    document.getElementById("follow-me").checked = false;
    map.fitBounds(bounds, { padding: 60 });

    // Close any open popup
    document.querySelectorAll(".maplibregl-popup").forEach((p) => p.remove());
  } catch (error) {
    showMessage(t("routeError"));
  }
}

// Draws each part of the trip. Walking = dashed line, biking = solid line.
function drawRoute() {
  routePins.forEach((m) => m.remove());
  routePins = [];

  if (routeInfo === null) {
    routeLines = { type: "FeatureCollection", features: [] };
  } else {
    routeLines = {
      type: "FeatureCollection",
      features: routeInfo.legs.map((leg) => ({
        type: "Feature",
        properties: { mode: leg.mode },
        geometry: leg.geometry
      }))
    };

    // Put a pin on the YouBike pickup and drop-off stations
    routeInfo.legs.forEach((leg) => {
      if (leg.to === null) return;
      const el = document.createElement("div");
      el.className = "route-pin";
      el.textContent = leg.mode === "foot" ? "🚲" : "🅿️";
      routePins.push(new maplibregl.Marker({ element: el }).setLngLat([leg.to.lng, leg.to.lat]).addTo(map));
    });
  }

  if (map.getSource("route-source")) map.getSource("route-source").setData(routeLines);
}

function showRouteCard() {
  const card = document.getElementById("route-card");
  if (routeInfo === null) {
    card.hidden = true;
    return;
  }
  card.hidden = false;

  // Show the place name in the current language
  let name = routeInfo.name;
  const station = youbikeStations.find((s) => s.lat === routeInfo.lat && s.lng === routeInfo.lng);
  const stop = points.find((p) => p.lat === routeInfo.lat && p.lng === routeInfo.lng);
  if (station) name = stationName(station);
  if (stop) name = stopName(stop);
  document.getElementById("route-to").textContent = t("routeTo", { name: name });

  // One line per part of the trip
  const steps = document.getElementById("route-steps");
  steps.innerHTML = "";
  let totalKm = 0;
  let totalMin = 0;

  routeInfo.legs.forEach((leg) => {
    totalKm += leg.km;
    totalMin += leg.min;

    let text = "";
    let extra = "";
    if (leg.mode === "foot" && leg.to !== null) {
      text = t("stepWalkToBike", { name: stationName(leg.to) });
      extra = t("stepBikesThere", { n: leg.to.bikes });
    } else if (leg.mode === "bike" && leg.to !== null) {
      text = t("stepRide", { name: stationName(leg.to) });
      extra = t("stepDocksThere", { n: leg.to.docks });
    } else if (leg.mode === "bike") {
      text = t("stepOwnBike", { name: name });
    } else {
      text = t("stepWalk", { name: name });
    }

    const li = document.createElement("li");
    li.className = leg.mode === "foot" ? "step-walk" : "step-bike";
    li.innerHTML = `<span class="step-icon">${leg.mode === "foot" ? "🚶" : "🚲"}</span>
      <span class="step-text">${escapeHtml(text)}<small>${extra}</small></span>
      <span class="step-num">${leg.km.toFixed(2)} km<small>${Math.max(1, Math.round(leg.min))} min</small></span>`;
    steps.appendChild(li);
  });

  document.getElementById("route-distance").textContent = totalKm.toFixed(2) + " km";
  document.getElementById("route-time").textContent = Math.max(1, Math.round(totalMin)) + " min";

  // Estimated time of arrival = the time now + how long the trip takes
  const arrival = new Date(Date.now() + totalMin * 60 * 1000);
  document.getElementById("route-arrive").textContent =
    arrival.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

// Update the arrival time every minute while a route is showing
setInterval(() => {
  if (routeInfo !== null) showRouteCard();
}, 60 * 1000);

document.getElementById("route-clear-btn").addEventListener("click", () => {
  routeInfo = null;
  drawRoute();
  showRouteCard();
});

// =====================================================
// CO2 & Commute Calculator
// =====================================================
const modeFactors = {
  bike: { factor: 0, speedKmh: 15, nameKey: "modeNameBike" },
  bus: { factor: 0.03, speedKmh: 20, nameKey: "modeNameBus" },
  walk: { factor: 0, speedKmh: 5, nameKey: "modeNameWalk" }
};

// How much CO2 a trip saves, using the choices in the calculator
function co2Saved(km) {
  const mode = modeFactors[document.getElementById("mode-select").value];
  const baselinePerKm = parseFloat(document.getElementById("baseline-select").value);
  return Math.max(0, km * (baselinePerKm - mode.factor));
}

function calculate() {
  const km = parseFloat(document.getElementById("distance-km").value) || 0;
  const result = document.getElementById("calc-result");
  if (km <= 0) {
    result.innerHTML = `<div class="result-sub">${t("calcNeedKm")}</div>`;
    return;
  }

  const mode = modeFactors[document.getElementById("mode-select").value];
  const savedKg = co2Saved(km);
  const minutes = Math.max(1, Math.round((km / mode.speedKmh) * 60));
  const yearKg = savedKg * 2 * 200; // there and back, about 200 school days

  result.innerHTML = `
    <div class="result-highlight">${t("calcSaved", { kg: savedKg.toFixed(2) })}</div>
    <div class="result-sub">${t("calcTime", { mode: t(mode.nameKey), min: minutes })}</div>
    <div class="result-sub">${t("calcYear", { kg: Math.round(yearKg) })}</div>`;
}

document.getElementById("calc-form").addEventListener("submit", (e) => {
  e.preventDefault();
  calculate();
});

// Recalculate as soon as any input changes
document.getElementById("distance-km").addEventListener("input", calculate);
document.getElementById("mode-select").addEventListener("change", calculate);
document.getElementById("baseline-select").addEventListener("change", calculate);

// "Add this trip to My Impact" button under the calculator
document.getElementById("save-calc-btn").addEventListener("click", () => {
  const km = parseFloat(document.getElementById("distance-km").value) || 0;
  if (km <= 0) return;
  addTrip(km);
  showMessage(t("tripSaved", { km: km.toFixed(2) }));
});

// =====================================================
// MY IMPACT (trip history)
// Saved with localStorage so it stays after a refresh.
// =====================================================
let trips = JSON.parse(localStorage.getItem("trips") || "[]");

function addTrip(km) {
  const modeKey = document.getElementById("mode-select").value;
  trips.unshift({
    date: new Date().toLocaleDateString(),
    km: km,
    mode: modeKey,
    kg: co2Saved(km)
  });
  localStorage.setItem("trips", JSON.stringify(trips));
  showTrips();
}

function showTrips() {
  let totalKm = 0;
  let totalKg = 0;
  trips.forEach((trip) => {
    totalKm += trip.km;
    totalKg += trip.kg;
  });

  document.getElementById("impact-trips").textContent = trips.length;
  document.getElementById("impact-km").textContent = totalKm.toFixed(1);
  document.getElementById("impact-co2").textContent = totalKg.toFixed(2);
  document.getElementById("stat-co2-total").textContent = totalKg.toFixed(1);

  // A tree absorbs about 21 kg of CO2 a year = about 0.058 kg a day
  const treeDays = Math.round(totalKg / (21 / 365));
  document.getElementById("impact-compare").textContent = trips.length > 0 ? t("impactTree", { days: treeDays }) : "";

  const icons = { bike: "🚲", bus: "🚌", walk: "🚶" };
  const list = document.getElementById("trips-list");
  list.innerHTML = "";
  trips.slice(0, 10).forEach((trip) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${icons[trip.mode]} ${trip.date}</span>
      <span>${trip.km.toFixed(2)} km</span>
      <b>−${trip.kg.toFixed(2)} kg</b>`;
    list.appendChild(li);
  });

  document.getElementById("trips-empty").hidden = trips.length > 0;
  document.getElementById("clear-trips-btn").hidden = trips.length === 0;
}

document.getElementById("clear-trips-btn").addEventListener("click", () => {
  if (!confirm(t("clearTripsConfirm"))) return;
  trips = [];
  localStorage.setItem("trips", "[]");
  showTrips();
});

// =====================================================
// Community / Accessibility Notes
// Saved with localStorage so they stay after a refresh.
// =====================================================
let notes = JSON.parse(localStorage.getItem("notes") || "[]");
let chosenSpot = null; // [lng, lat] picked by tapping the map
let chosenMarker = null;

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function showNotes() {
  const list = document.getElementById("notes-list");
  list.innerHTML = "";

  // Remove old note markers from the map
  markers.notes.forEach((m) => m.remove());
  markers.notes = [];

  notes.forEach((note, index) => {
    const li = document.createElement("li");
    li.innerHTML = `<div class="note-text"><strong>${escapeHtml(note.loc)}:</strong> ${escapeHtml(note.detail)}
      <time>${note.date}${note.lng ? " · " + t("onMap") : ""}</time></div>
      <button type="button" aria-label="Delete note">✕</button>`;

    // Delete button
    li.querySelector("button").addEventListener("click", () => {
      notes.splice(index, 1);
      saveNotes();
      showNotes();
    });

    // If the note has a spot, put a pink dot on the map
    if (note.lng) {
      const marker = new maplibregl.Marker({ element: makeDot("#e879f9") })
        .setLngLat([note.lng, note.lat])
        .setPopup(new maplibregl.Popup({ offset: 12 }).setHTML(
          `<strong>${escapeHtml(note.loc)}</strong><br/>${escapeHtml(note.detail)}`
        ));
      if (document.getElementById("filter-notes").checked) marker.addTo(map);
      markers.notes.push(marker);

      li.querySelector(".note-text").addEventListener("click", () => {
        map.flyTo({ center: [note.lng, note.lat], zoom: 17 });
      });
    }

    list.appendChild(li);
  });

  document.getElementById("notes-empty").hidden = notes.length > 0;
}

// When "Pin this note" is ticked, tapping the map chooses the spot
map.on("click", (e) => {
  if (!document.getElementById("note-pin").checked) return;

  chosenSpot = [e.lngLat.lng, e.lngLat.lat];
  if (chosenMarker === null) {
    chosenMarker = new maplibregl.Marker({ color: "#e879f9" });
  }
  chosenMarker.setLngLat(chosenSpot).addTo(map);
  showMessage(t("noteSpotChosen"));
});

document.getElementById("note-pin").addEventListener("change", (e) => {
  if (e.target.checked) {
    // If we are tracking, start with your current location
    if (lastPos !== null) {
      chosenSpot = [lastPos.lng, lastPos.lat];
      if (chosenMarker === null) chosenMarker = new maplibregl.Marker({ color: "#e879f9" });
      chosenMarker.setLngLat(chosenSpot).addTo(map);
      showMessage(t("notePinHere"));
    } else {
      showMessage(t("notePinTap"));
    }
  } else {
    chosenSpot = null;
    if (chosenMarker) chosenMarker.remove();
  }
});

document.getElementById("report-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const loc = document.getElementById("note-location").value.trim();
  const detail = document.getElementById("note-detail").value.trim();
  const pin = document.getElementById("note-pin").checked;
  if (!loc || !detail) return;

  if (pin && chosenSpot === null) {
    showMessage(t("noteNeedSpot"));
    return;
  }

  notes.unshift({
    loc: loc,
    detail: detail,
    date: new Date().toLocaleString(),
    lng: pin ? chosenSpot[0] : null,
    lat: pin ? chosenSpot[1] : null
  });
  saveNotes();
  showNotes();

  e.target.reset();
  chosenSpot = null;
  if (chosenMarker) chosenMarker.remove();
  showMessage(t("noteSaved"));
});

// =====================================================
// ENGLISH / 中文 BUTTON
// =====================================================
function applyLanguage() {
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";

  // Every element marked with data-i18n gets its text
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.getElementById("lang-btn").textContent = t("langButton");

  // Parts that JavaScript writes need to be redrawn too
  setTrackStatus(trackStatusKey);
  showTrackButton();
  showMapStyleButton();
  showYoubikeStatus();
  showAreaLabels();
  showRouteCard();
  showCategoryChips();
  calculate();
  showTrips();
  showNotes();
  markers.transit.forEach((m, i) => m.getPopup().setHTML(stopPopupHtml(points[i])));
  if (lastPos !== null) showNearest(lastPos.lat, lastPos.lng);
}

document.getElementById("lang-btn").addEventListener("click", () => {
  lang = lang === "en" ? "zh" : "en";
  localStorage.setItem("lang", lang);
  applyLanguage();
});

// =====================================================
// START
// =====================================================
document.getElementById("stat-transit-count").textContent = points.filter((p) => p.accessible).length;
applyLanguage();
loadYouBike();
setInterval(loadYouBike, 2 * 60 * 1000); // refresh YouBike every 2 minutes
