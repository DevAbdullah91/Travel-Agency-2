/**
 * ---------------------------------------
 * Custom amCharts 4 Map (Main.js)
 * ---------------------------------------
 */
am4core.useTheme(am4themes_animated);

var chart = am4core.create("chartdiv", am4maps.MapChart);
chart.geodata = am4geodata_worldLow;
chart.projection = new am4maps.projections.Orthographic();
chart.panBehavior = "rotateLong";
chart.deltaLatitude = -10;
chart.padding(20, 20, 20, 20);
chart.maxZoomLevel = 1;
chart.minZoomLevel = 1;

/**
 * ---------------------------------------
 * Data: clickable countries (from ACF localized data)
 * ---------------------------------------
 */
var locations =
  typeof RulerStaticMap !== "undefined" && Array.isArray(RulerStaticMap.locations)
    ? RulerStaticMap.locations
    : [];

var clickableCountries = locations
  .map(function (l) { return l.country_code; })
  .filter(Boolean);

/**
 * ---------------------------------------
 * Series
 * ---------------------------------------
 */
var polygonSeries = chart.series.push(new am4maps.MapPolygonSeries());
polygonSeries.useGeodata = true;

/**
 * ---------------------------------------
 * State: selection + tooltip pin (optional)
 * ---------------------------------------
 */
var activeCountry = null;      // selected country code
var selectedPolygon = null;    // selected polygon reference (for isActive state)

var stickyPolygon = null;      // if you still need "sticky tooltip" behavior

function setStickyCountryTooltip(code) {
  // clear previous
  if (stickyPolygon) {
    stickyPolygon.isHover = false;
    stickyPolygon.hideTooltip();
    stickyPolygon = null;
  }

  if (!code) return;

  var p = polygonSeries.getPolygonById(code);
  if (!p) return;

  // If your adapter returns "" for non-clickables, this avoids showing empty tooltips
  if (!p.tooltipText) return;

  stickyPolygon = p;

  // Force hover look
  p.isHover = true;

  // Show tooltip
  p.showTooltip();
}

function clearStickyCountryTooltip() {
  setStickyCountryTooltip(null);
}

/**
 * ---------------------------------------
 * UI: Panels
 * ---------------------------------------
 */
function setActiveCountryPanel(code) {
  var panelsWrap = document.querySelector("[data-ruler-map-panels]");
  if (!panelsWrap) return;

  var panels = panelsWrap.querySelectorAll(".ruler-map-panel");
  panels.forEach(function (p) {
    var isMatch = p.getAttribute("data-country") === code;
    p.classList.toggle("is-active", isMatch);
    p.setAttribute("aria-hidden", isMatch ? "false" : "true");
  });
}

function clearActiveCountryPanel() {
  var panelsWrap = document.querySelector("[data-ruler-map-panels]");
  if (!panelsWrap) return;

  var panels = panelsWrap.querySelectorAll(".ruler-map-panel");
  panels.forEach(function (p) {
    p.classList.remove("is-active");
    p.setAttribute("aria-hidden", "true");
  });
}

/**
 * ---------------------------------------
 * Globe focus
 * ---------------------------------------
 */
let animation;

function focusCountryOnGlobe(countryCode, horizontalOnly) {
  var polygon = polygonSeries.getPolygonById(countryCode);
  if (!polygon) return;

  var lon = polygon.visualLongitude;
  var lat = polygon.visualLatitude;

  if (typeof lon !== "number") return;
  if (!horizontalOnly && typeof lat !== "number") return;

  if (animation) animation.stop();

  chart.animate({ property: "deltaLongitude", to: -lon }, 900, am4core.ease.cubicOut);

  // if (!horizontalOnly) {
  //   chart.animate({ property: "deltaLatitude", to: -lat }, 900, am4core.ease.cubicOut);
  // }
}

/**
 * ---------------------------------------
 * Selection helpers (single source of truth)
 * ---------------------------------------
 */
function applySelectedPolygonVisual(code) {
  // clear previous polygon "active" state
  if (selectedPolygon) {
    selectedPolygon.isActive = false;
    selectedPolygon = null;
  }

  if (!code) return;

  var p = polygonSeries.getPolygonById(code);
  if (!p) return;

  selectedPolygon = p;
  selectedPolygon.isActive = true;
}

function setSelection(code, opts) {
  opts = opts || {};
  var focus = !!opts.focus; // whether to rotate globe to selection

  if (!code || !clickableCountries.includes(code)) {
    activeCountry = null;
    clearActiveCountryPanel();
    applySelectedPolygonVisual(null);
    polygonSeries.invalidateRawData();
    return;
  }

  // toggle
  if (activeCountry === code) {
    activeCountry = null;
    clearActiveCountryPanel();
    applySelectedPolygonVisual(null);
  } else {
    activeCountry = code;
    setActiveCountryPanel(code);
    applySelectedPolygonVisual(code);

    if (focus) focusCountryOnGlobe(code, true);
  }

  polygonSeries.invalidateRawData();
}

/**
 * ---------------------------------------
 * Bind panel clicks
 * ---------------------------------------
 */
function bindPanelClicks() {
  var panelsWrap = document.querySelector("[data-ruler-map-panels]");
  if (!panelsWrap) return;

  var panels = panelsWrap.querySelectorAll(".ruler-map-panel[data-country]");
  panels.forEach(function (panel) {
    panel.style.cursor = "pointer";
    panel.setAttribute("role", "button");
    panel.setAttribute("tabindex", "0");

    function activateFromPanel() {
      var code = panel.getAttribute("data-country");
      setSelection(code, { focus: true });
    }

    panel.addEventListener("click", activateFromPanel);

    panel.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateFromPanel();
      }
    });
  });
}

bindPanelClicks();

/**
 * ---------------------------------------
 * Polygons template
 * ---------------------------------------
 */
var polygonTemplate = polygonSeries.mapPolygons.template;
polygonTemplate.tooltipText = "{name}";
polygonTemplate.stroke = am4core.color("#fff");
polygonTemplate.strokeWidth = 0.5;
polygonTemplate.nonScalingStroke = true;
polygonTemplate.fill = am4core.color("#E0E0E0");
polygonTemplate.cursorOverStyle = am4core.MouseCursorStyle.default;

// Tooltip ONLY for clickable countries
polygonTemplate.adapter.add("tooltipText", function (text, target) {
  if (!target.dataItem || !target.dataItem.dataContext) return "";
  var id = target.dataItem.dataContext.id;
  return clickableCountries.includes(id) ? "{name}" : "";
});

// Fill adapter for non-selected states
// IMPORTANT: let "active" state control fill when polygon.isActive === true
polygonTemplate.adapter.add("fill", function (fill, target) {
  // If selected, do NOT override with adapter (active state will handle it)
  if (target.isActive) return fill;

  if (!target.dataItem || !target.dataItem.dataContext) return fill;

  var id = target.dataItem.dataContext.id;

  // clickable but not selected
  if (clickableCountries.includes(id)) return am4core.color("#262262");

  // neutral
  return am4core.color("#d8d2c7");
});

// Cursor style adapter
polygonTemplate.adapter.add("cursorOverStyle", function (style, target) {
  if (!target.dataItem || !target.dataItem.dataContext) return style;
  var id = target.dataItem.dataContext.id;
  return clickableCountries.includes(id)
    ? am4core.MouseCursorStyle.pointer
    : am4core.MouseCursorStyle.default;
});

// Hover state (optional)
// var hs = polygonTemplate.states.create("hover");
// hs.properties.fill = am4core.color("#1F8FC6");

// Selected country state (THIS is your "selected fill" like hover, but persistent)
var activeState = polygonTemplate.states.create("active");
activeState.properties.fill = am4core.color("#27AAE1"); // selected color

// Click event for map polygons (toggle selection)
polygonTemplate.events.on("hit", function (ev) {
  if (!ev.target.dataItem || !ev.target.dataItem.dataContext) return;

  var id = ev.target.dataItem.dataContext.id;
  if (!clickableCountries.includes(id)) return;

  setSelection(id, { focus: true });
});

/**
 * ---------------------------------------
 * Graticule lines + background
 * ---------------------------------------
 */
var graticuleSeries = chart.series.push(new am4maps.GraticuleSeries());
graticuleSeries.mapLines.template.line.stroke = am4core.color("#262262");
graticuleSeries.mapLines.template.line.strokeOpacity = 0.08;
graticuleSeries.fitExtent = false;

chart.backgroundSeries.mapPolygons.template.polygon.fillOpacity = 1;
chart.backgroundSeries.mapPolygons.template.polygon.fill = am4core.color("#e8e1d6");

/**
 * ---------------------------------------
 * Init globe to side with clickable countries (horizontal only)
 * ---------------------------------------
 */
function initGlobeToActiveCountriesHorizontalOnly() {
  var ids = clickableCountries.slice();
  if (!ids.length) return;

  var sumX = 0, sumY = 0, count = 0;

  ids.forEach(function (code) {
    var p = polygonSeries.getPolygonById(code);
    if (!p) return;

    var lon = p.visualLongitude;
    if (typeof lon !== "number") return;

    var rad = lon * Math.PI / 180;
    sumX += Math.cos(rad);
    sumY += Math.sin(rad);
    count++;
  });

  if (!count) return;

  var avgLon = Math.atan2(sumY, sumX) * 180 / Math.PI;
  chart.deltaLongitude = -avgLon;
}

polygonSeries.events.on("inited", function () {
  initGlobeToActiveCountriesHorizontalOnly();

  // If you ever want to preselect a country on load:
  // var defaultCode = clickableCountries[0];
  // if (defaultCode) setSelection(defaultCode, { focus: false });
});

/**
 * ---------------------------------------
 * Optional slow rotation (currently disabled)
 * ---------------------------------------
 */
// setTimeout(function () {
//   if (!activeCountry) {
//     animation = chart.animate({ property: "deltaLongitude", to: 100000 }, 20000000);
//   }
// }, 3000);

chart.seriesContainer.events.on("down", function () {
  if (animation) animation.stop();
});
