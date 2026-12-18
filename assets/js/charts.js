/* Small SVG chart helpers: horizontal bars, columns, lines. Every chart has a hover
 * layer and a table view; labels are inserted with textContent. */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const SERIES = ["var(--series-1)", "var(--series-2)", "var(--series-3)", "var(--series-4)"];
  const EN = (document.documentElement.lang || "").startsWith("en");
  const LOCALE = EN ? "en-US" : "zh-CN";

  function svgEl(tag, attrs, parent) {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }
  function text(parent, x, y, str, attrs) {
    const t = svgEl("text", Object.assign({ x, y }, attrs || {}), parent);
    t.textContent = str;
    return t;
  }
  function fmt(v, digits) {
    if (typeof v !== "number") return String(v);
    if (digits !== undefined) return v.toLocaleString(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits });
    return v.toLocaleString(LOCALE);
  }
  function niceMax(v) {
    if (v <= 0) return 1;
    const p = Math.pow(10, Math.floor(Math.log10(v)));
    for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= v) return m * p;
    return 10 * p;
  }
  // A bar whose data end is rounded (4px) and whose baseline end is square.
  function hbarPath(x0, y, w, h, r) {
    r = Math.min(r, w, h / 2);
    return `M${x0},${y}H${x0 + w - r}Q${x0 + w},${y} ${x0 + w},${y + r}V${y + h - r}Q${x0 + w},${y + h} ${x0 + w - r},${y + h}H${x0}Z`;
  }
  function vbarPath(x, y0, w, h, r) {
    r = Math.min(r, h, w / 2);
    return `M${x},${y0}V${y0 - h + r}Q${x},${y0 - h} ${x + r},${y0 - h}H${x + w - r}Q${x + w},${y0 - h} ${x + w},${y0 - h + r}V${y0}Z`;
  }

  // Re-render only when the width changes (rendering itself changes the height).
  function observeWidth(el, render) {
    let last = el.clientWidth;
    new ResizeObserver(() => {
      if (el.clientWidth !== last && el.clientWidth > 0) {
        last = el.clientWidth;
        render();
      }
    }).observe(el);
  }

  function frame(container, opts) {
    container.classList.add("chart");
    container.textContent = "";
    const head = document.createElement("div");
    head.className = "chart-head";
    const titles = document.createElement("div");
    const title = document.createElement("div");
    title.className = "chart-title";
    title.textContent = opts.title || "";
    titles.appendChild(title);
    if (opts.subtitle) {
      const sub = document.createElement("div");
      sub.className = "chart-sub";
      sub.textContent = opts.subtitle;
      titles.appendChild(sub);
    }
    const toggle = document.createElement("button");
    toggle.className = "chart-toggle";
    toggle.type = "button";
    const label = (table) => (EN ? (table ? "Chart" : "Table") : (table ? "图表" : "表格"));
    toggle.textContent = label(false);
    toggle.addEventListener("click", () => {
      const on = container.classList.toggle("show-table");
      toggle.textContent = label(on);
    });
    head.append(titles, toggle);
    container.appendChild(head);
    const legend = document.createElement("div");
    legend.className = "legend";
    container.appendChild(legend);
    const holder = document.createElement("div");
    holder.style.position = "relative";
    container.appendChild(holder);
    const tip = document.createElement("div");
    tip.className = "tooltip";
    holder.appendChild(tip);
    const table = document.createElement("div");
    table.className = "table-view";
    container.appendChild(table);
    return { holder, tip, legend, table };
  }

  function fillTable(el, header, rows) {
    const t = document.createElement("table");
    t.className = "data";
    const tr = document.createElement("tr");
    header.forEach((h, i) => {
      const th = document.createElement("th");
      th.textContent = h;
      if (i > 0) th.className = "num";
      tr.appendChild(th);
    });
    t.appendChild(tr);
    rows.forEach((r) => {
      const row = document.createElement("tr");
      r.forEach((c, i) => {
        const td = document.createElement("td");
        td.textContent = c;
        if (i > 0) td.className = "num";
        row.appendChild(td);
      });
      t.appendChild(row);
    });
    el.textContent = "";
    el.appendChild(t);
  }

  function showTip(tip, holder, x, y, title, rows) {
    tip.textContent = "";
    if (title) {
      const t = document.createElement("div");
      t.className = "tt-title";
      t.textContent = title;
      tip.appendChild(t);
    }
    rows.forEach((r) => {
      const row = document.createElement("div");
      row.className = "tt-row";
      if (r.color) {
        const i = document.createElement("i");
        i.style.background = r.color;
        row.appendChild(i);
      }
      const b = document.createElement("b");
      b.textContent = r.value;
      const s = document.createElement("span");
      s.textContent = r.label;
      row.append(b, s);
      tip.appendChild(row);
    });
    tip.style.display = "block";
    const w = holder.clientWidth;
    const tw = tip.offsetWidth;
    tip.style.left = Math.min(Math.max(0, x + 14), w - tw) + "px";
    tip.style.top = Math.max(0, y - 10) + "px";
  }

  /* Horizontal bars: rows [{label, value, note}] */
  function bars(container, opts) {
    const parts = frame(container, opts);
    const rows = opts.rows;
    const render = () => {
      const W = parts.holder.clientWidth || 600;
      const labelW = opts.labelWidth || 170;
      const rowH = 30;
      const H = rows.length * rowH + 26;
      parts.holder.querySelectorAll("svg").forEach((s) => s.remove());
      const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, height: H, role: "img" }, null);
      parts.holder.insertBefore(svg, parts.tip);
      const x0 = labelW;
      const plotW = W - labelW - 70;
      const max = niceMax(Math.max(...rows.map((r) => r.value)));
      const ticks = Number.isInteger(max / 4) ? 4 : 5;
      for (let i = 0; i <= ticks; i++) {
        const x = x0 + (plotW * i) / ticks;
        svgEl("line", { x1: x, x2: x, y1: 0, y2: H - 22, stroke: i === 0 ? "var(--baseline)" : "var(--grid)", "stroke-width": 1 }, svg);
        text(svg, x, H - 6, fmt((max * i) / ticks), { "text-anchor": "middle" });
      }
      rows.forEach((r, i) => {
        const y = i * rowH + 7;
        const w = Math.max(1, (plotW * r.value) / max);
        const g = svgEl("g", { tabindex: 0 }, svg);
        svgEl("rect", { x: 0, y: y - 4, width: W, height: rowH, fill: "transparent" }, g);
        text(g, x0 - 10, y + 12, r.label, { "text-anchor": "end", class: "ink" });
        const bar = svgEl("path", { d: hbarPath(x0, y, w, 16, 4), fill: opts.color || SERIES[0] }, g);
        text(g, x0 + w + 6, y + 12, opts.format ? opts.format(r.value) : fmt(r.value), { class: "strong" });
        const enter = (ev) => {
          bar.setAttribute("opacity", "0.78");
          const box = parts.holder.getBoundingClientRect();
          const px = ev.clientX ? ev.clientX - box.left : x0 + w;
          showTip(parts.tip, parts.holder, px, y, r.label, [{ value: opts.format ? opts.format(r.value) : fmt(r.value), label: r.note || opts.unit || "" }]);
        };
        g.addEventListener("pointermove", enter);
        g.addEventListener("focus", enter);
        const leave = () => { bar.removeAttribute("opacity"); parts.tip.style.display = "none"; };
        g.addEventListener("pointerleave", leave);
        g.addEventListener("blur", leave);
      });
    };
    fillTable(parts.table, [opts.labelHeader || "", opts.valueHeader || ""], rows.map((r) => [r.label, opts.format ? opts.format(r.value) : fmt(r.value)]));
    render();
    observeWidth(parts.holder, render);
  }

  /* Columns: rows [{label, value}] */
  function columns(container, opts) {
    const parts = frame(container, opts);
    const rows = opts.rows;
    const render = () => {
      const W = parts.holder.clientWidth || 500;
      const H = opts.height || 220;
      parts.holder.querySelectorAll("svg").forEach((s) => s.remove());
      const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, height: H, role: "img" }, null);
      parts.holder.insertBefore(svg, parts.tip);
      const left = 52, right = 10, top = 18, bottom = 40;
      const plotW = W - left - right, plotH = H - top - bottom;
      const max = niceMax(Math.max(...rows.map((r) => r.value)));
      const ticks = Number.isInteger(max / 4) ? 4 : 5;
      for (let i = 0; i <= ticks; i++) {
        const y = top + plotH - (plotH * i) / ticks;
        svgEl("line", { x1: left, x2: W - right, y1: y, y2: y, stroke: i === 0 ? "var(--baseline)" : "var(--grid)", "stroke-width": 1 }, svg);
        text(svg, left - 8, y + 4, fmt((max * i) / ticks), { "text-anchor": "end" });
      }
      const band = plotW / rows.length;
      const bw = Math.min(24, band * 0.6);
      rows.forEach((r, i) => {
        const cx = left + band * (i + 0.5);
        const h = Math.max(1, (plotH * r.value) / max);
        const g = svgEl("g", { tabindex: 0 }, svg);
        svgEl("rect", { x: cx - band / 2, y: top, width: band, height: plotH, fill: "transparent" }, g);
        const bar = svgEl("path", { d: vbarPath(cx - bw / 2, top + plotH, bw, h, 4), fill: opts.color || SERIES[0] }, g);
        text(g, cx, top + plotH - h - 6, fmt(r.value), { "text-anchor": "middle", class: "strong" });
        text(g, cx, top + plotH + 16, r.label, { "text-anchor": "middle", class: "ink" });
        const enter = () => {
          bar.setAttribute("opacity", "0.78");
          showTip(parts.tip, parts.holder, cx, top + plotH - h, (opts.xName || "") + r.label, [{ value: fmt(r.value), label: opts.unit || "" }]);
        };
        g.addEventListener("pointermove", enter);
        g.addEventListener("focus", enter);
        const leave = () => { bar.removeAttribute("opacity"); parts.tip.style.display = "none"; };
        g.addEventListener("pointerleave", leave);
        g.addEventListener("blur", leave);
      });
      if (opts.xLabel) text(svg, left + plotW / 2, H - 4, opts.xLabel, { "text-anchor": "middle" });
    };
    fillTable(parts.table, [opts.labelHeader || "", opts.valueHeader || ""], rows.map((r) => [r.label, fmt(r.value)]));
    render();
    observeWidth(parts.holder, render);
  }

  /* Lines: x [..], series [{name, values}], markers [{x, label}] — one shared y axis. */
  function lines(container, opts) {
    const parts = frame(container, opts);
    const xs = opts.x;
    const series = opts.series.map((s, i) => Object.assign({ color: SERIES[i] }, s));
    series.forEach((s) => {
      const span = document.createElement("span");
      const i = document.createElement("i");
      i.style.background = s.color;
      const t = document.createElement("b");
      t.style.fontWeight = "400";
      t.textContent = s.name;
      span.append(i, t);
      parts.legend.appendChild(span);
    });
    const yMax = opts.yMax || niceMax(Math.max(...series.flatMap((s) => s.values)));
    const yFmt = opts.yFormat || ((v) => fmt(v));
    const render = () => {
      const W = parts.holder.clientWidth || 600;
      const H = opts.height || 260;
      parts.holder.querySelectorAll("svg").forEach((s) => s.remove());
      const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, height: H, role: "img" }, null);
      parts.holder.insertBefore(svg, parts.tip);
      const left = 46, right = 14, top = 22, bottom = 36;
      const plotW = W - left - right, plotH = H - top - bottom;
      const xMin = xs[0], xMax = xs[xs.length - 1];
      const X = (v) => left + ((v - xMin) / (xMax - xMin)) * plotW;
      const Y = (v) => top + plotH - (v / yMax) * plotH;
      for (let i = 0; i <= 4; i++) {
        const v = (yMax * i) / 4;
        svgEl("line", { x1: left, x2: W - right, y1: Y(v), y2: Y(v), stroke: i === 0 ? "var(--baseline)" : "var(--grid)", "stroke-width": 1 }, svg);
        text(svg, left - 8, Y(v) + 4, yFmt(v), { "text-anchor": "end" });
      }
      (opts.markers || []).forEach((m) => {
        svgEl("line", { x1: X(m.x), x2: X(m.x), y1: top - 4, y2: top + plotH, stroke: "var(--grid)", "stroke-width": 1 }, svg);
        text(svg, X(m.x), top - 8, m.label, { "text-anchor": "middle", class: "ink" });
      });
      for (let i = 0; i <= 5; i++) {
        const v = xMin + ((xMax - xMin) * i) / 5;
        text(svg, X(v), top + plotH + 16, fmt(v, 1), { "text-anchor": "middle" });
      }
      if (opts.xLabel) text(svg, left + plotW / 2, H - 2, opts.xLabel, { "text-anchor": "middle" });
      series.forEach((s) => {
        const d = s.values.map((v, i) => `${i ? "L" : "M"}${X(xs[i]).toFixed(1)},${Y(v).toFixed(1)}`).join("");
        svgEl("path", { d, fill: "none", stroke: s.color, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
      });
      const cross = svgEl("line", { y1: top, y2: top + plotH, stroke: "var(--ink-3)", "stroke-width": 1, visibility: "hidden" }, svg);
      const dots = series.map((s) => svgEl("circle", { r: 4, fill: s.color, stroke: "var(--card)", "stroke-width": 2, visibility: "hidden" }, svg));
      const hit = svgEl("rect", { x: left, y: top, width: plotW, height: plotH, fill: "transparent", tabindex: 0 }, svg);
      const at = (i) => {
        const x = X(xs[i]);
        cross.setAttribute("x1", x);
        cross.setAttribute("x2", x);
        cross.setAttribute("visibility", "visible");
        series.forEach((s, k) => {
          dots[k].setAttribute("cx", x);
          dots[k].setAttribute("cy", Y(s.values[i]));
          dots[k].setAttribute("visibility", "visible");
        });
        showTip(parts.tip, parts.holder, x, top + 10, (opts.xName || "x") + " = " + fmt(xs[i], 2),
          series.map((s) => ({ color: s.color, label: s.name, value: yFmt(s.values[i]) })));
      };
      let focusIdx = 0;
      hit.addEventListener("pointermove", (ev) => {
        const box = svg.getBoundingClientRect();
        const px = ((ev.clientX - box.left) / box.width) * W;
        const v = xMin + ((px - left) / plotW) * (xMax - xMin);
        let best = 0;
        xs.forEach((x, i) => { if (Math.abs(x - v) < Math.abs(xs[best] - v)) best = i; });
        focusIdx = best;
        at(best);
      });
      hit.addEventListener("keydown", (ev) => {
        if (ev.key === "ArrowRight") focusIdx = Math.min(xs.length - 1, focusIdx + 1);
        else if (ev.key === "ArrowLeft") focusIdx = Math.max(0, focusIdx - 1);
        else return;
        ev.preventDefault();
        at(focusIdx);
      });
      hit.addEventListener("focus", () => at(focusIdx));
      const leave = () => {
        cross.setAttribute("visibility", "hidden");
        dots.forEach((d) => d.setAttribute("visibility", "hidden"));
        parts.tip.style.display = "none";
      };
      hit.addEventListener("pointerleave", leave);
      hit.addEventListener("blur", leave);
    };
    const step = Math.max(1, Math.round(xs.length / 21));
    const tableRows = [];
    for (let i = 0; i < xs.length; i += step) tableRows.push([fmt(xs[i], 2)].concat(series.map((s) => yFmt(s.values[i]))));
    fillTable(parts.table, [opts.xName || "x"].concat(series.map((s) => s.name)), tableRows);
    render();
    observeWidth(parts.holder, render);
  }

  window.Charts = { bars, columns, lines, fmt };
})();
