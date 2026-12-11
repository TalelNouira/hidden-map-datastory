/* Mount the story charts.
 * Each <figure class="chart" data-chart="NAME"> has a JSON spec in
 * <script type="application/json" id="spec-NAME">: {data, layout, views, compact}.
 * Buttons, menus and the shuffle button each apply one "view" (a Plotly update,
 * plus an optional new headline above the plot).
 * On narrow screens, "compact" overrides are merged into the spec before drawing.
 * Charts are drawn when they scroll into view, so the page loads fast.
 */
(function () {
  "use strict";

  var CONFIG = { responsive: true, displayModeBar: false, scrollZoom: false, doubleClick: false };
  var NARROW = 560;

  // Set a dotted path such as "xaxis.tickvals" or "annotations[3].text" on an object.
  function setPath(target, path, value) {
    var parts = path.replace(/\[(\d+)\]/g, ".$1").split(".");
    var node = target;
    for (var i = 0; i < parts.length - 1; i++) {
      if (node[parts[i]] === undefined || node[parts[i]] === null) {
        node[parts[i]] = /^\d+$/.test(parts[i + 1]) ? [] : {};
      }
      node = node[parts[i]];
    }
    node[parts[parts.length - 1]] = value;
  }

  function applyCompact(spec, plot) {
    var compact = spec.compact;
    if (!compact || plot.clientWidth >= NARROW) { return; }
    if (compact.height) {
      spec.layout.height = compact.height;
      plot.style.height = compact.height + "px";
    }
    Object.keys(compact.layout || {}).forEach(function (path) {
      setPath(spec.layout, path, compact.layout[path]);
    });
    Object.keys(compact.traces || {}).forEach(function (key) {
      var targets = key === "all" ? spec.data : [spec.data[Number(key)]];
      targets.forEach(function (trace) {
        Object.keys(compact.traces[key]).forEach(function (path) {
          setPath(trace, path, compact.traces[key][path]);
        });
      });
    });
  }

  function applyView(figure, plot, view) {
    if (!view) { return Promise.resolve(); }
    if (typeof view.headline === "string") {
      var headline = figure.querySelector(".chart-headline");
      if (headline) { headline.innerHTML = view.headline; }
    }
    if (view.method === "animate") {
      var frame = { data: view.data || [], traces: view.traces };
      return Plotly.animate(plot, frame, {
        transition: { duration: 650, easing: "cubic-in-out" },
        frame: { duration: 650, redraw: true }
      }).then(function () {
        return view.layout ? Plotly.relayout(plot, view.layout) : null;
      });
    }
    if (view.method === "restyle") {
      return Plotly.restyle(plot, view.data || {}, view.traces);
    }
    return Plotly.update(plot, view.data || {}, view.layout || {}, view.traces);
  }

  function wire(figure, plot, spec) {
    var controls = figure.querySelectorAll("[data-control]");
    var selects = figure.querySelectorAll("[data-control='select'] select");

    controls.forEach(function (control) {
      var kind = control.getAttribute("data-control");

      if (kind === "buttons") {
        var buttons = control.querySelectorAll("button[data-view]");
        buttons.forEach(function (button) {
          button.addEventListener("click", function () {
            buttons.forEach(function (b) {
              b.classList.toggle("is-active", b === button);
              b.setAttribute("aria-pressed", b === button ? "true" : "false");
            });
            applyView(figure, plot, spec.views[Number(button.getAttribute("data-view"))]);
          });
        });
      }

      if (kind === "select") {
        var select = control.querySelector("select");
        select.addEventListener("change", function () {
          if (select.value === "") { return; }
          selects.forEach(function (other) { if (other !== select) { other.value = ""; } });
          applyView(figure, plot, spec.views[Number(select.value)]);
        });
      }

      if (kind === "shuffle") {
        var shuffle = control.querySelector("button");
        var pool = JSON.parse(shuffle.getAttribute("data-views"));
        var current = pool[0];
        shuffle.addEventListener("click", function () {
          var next = current;
          while (pool.length > 1 && next === current) {
            next = pool[Math.floor(Math.random() * pool.length)];
          }
          current = next;
          applyView(figure, plot, spec.views[next]);
        });
      }
    });
  }

  function mount(figure) {
    if (figure.getAttribute("data-mounted")) { return; }
    figure.setAttribute("data-mounted", "1");
    var name = figure.getAttribute("data-chart");
    var specElement = document.getElementById("spec-" + name);
    var plot = figure.querySelector(".chart-plot");
    if (!specElement || !plot || typeof Plotly === "undefined") { return; }
    var spec = JSON.parse(specElement.textContent);
    applyCompact(spec, plot);
    Plotly.newPlot(plot, spec.data, spec.layout, CONFIG).then(function () {
      wire(figure, plot, spec);
    });
  }

  function start() {
    var figures = Array.prototype.slice.call(document.querySelectorAll("figure.chart[data-chart]"));
    if (!("IntersectionObserver" in window)) {
      figures.forEach(mount);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          mount(entry.target);
        }
      });
    }, { rootMargin: "400px 0px" });
    figures.forEach(function (figure) { observer.observe(figure); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
