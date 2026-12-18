(function () {
  "use strict";
  const collection = window.SITE_DATA.showcase;
  if (!collection || !document.getElementById("species-gallery")) return;
  const english = document.documentElement.lang.startsWith("en");
  const text = (zh, en) => english ? en : zh;
  const element = (id) => document.getElementById(id);
  const plants = collection.plants;
  const viewers = new Map();
  const loads = new Map();
  let active = null;
  let viewer = null;
  let revision = 0;
  let idMode = false;
  const descriptions = {
    chondrilla: ["纤细的茎与狭长叶片，托起浅色总苞和黄色花头。稀疏、轻盈的株形是这个预设的特征。", "Wiry stems and narrow leaves carry pale involucres and yellow flower heads. A sparse, airy habit is intentional."],
    daisy: ["白色舌状花围绕黄色花盘。当前预设仍是带叶分枝主茎，并非真实雏菊的基生莲座，这是尚未解决的建模限制。", "White rays surround a yellow disc. This preset still uses a leafy branched stem, not the basal rosette of Bellis perennis: an unresolved modelling limitation."],
    cosmos: ["粉色花瓣与细窄叶片形成轻盈的轮廓。沿着时间轴，观察侧花梗抽出、花苞膨大和逐渐开放。", "Pink rays and fine foliage form an airy silhouette. Follow lateral emergence, bud swelling and opening along the timeline."],
    sunflower: ["较粗的主茎、宽叶与深色花盘。这是分枝型向日葵的风格化近似；比例调整并没有在所有候选上提升通过率。", "A thicker stem, broader leaves and dark flower discs. This is a stylised branched sunflower; proportion tuning did not improve acceptance across all candidates."],
    cornflower: ["蓝紫色花头与灰绿色叶片，在同一套器官拓扑和生长机制中形成不同的外观。花瓣仍使用简化网格。", "Blue-violet heads and grey-green leaves give the shared topology and growth system a different character. Ray geometry remains simplified."],
  };
  const stageNames = english ? ["Seedling", "Elongation", "Branching", "Budding", "Flowering", "Mature"]
    : ["幼苗期", "伸长期", "分枝期", "孕蕾期", "开花期", "成熟期"];
  const name = (plant) => english ? plant.name_en : plant.name;
  const make = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  };
  const playLabel = () => text("▶ 播放生长", "▶ Play growth");
  const syncTime = (time) => {
    element("species-time").value = Math.round(time * 1000);
    element("species-time-label").textContent = time.toFixed(2);
    document.querySelectorAll("#species-stages button").forEach((button, index) => {
      button.classList.toggle("on", index === Math.round(time * 5));
    });
  };
  const pause = () => {
    if (viewer) viewer.pause();
    element("species-play").textContent = playLabel();
  };
  const load = (plant) => {
    if (window.PLANT_SPECIES && window.PLANT_SPECIES[plant.key]) return Promise.resolve();
    if (loads.has(plant.key)) return loads.get(plant.key);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = plant.viewer;
      script.onload = resolve;
      script.onerror = () => { loads.delete(plant.key); script.remove(); reject(new Error("mesh unavailable")); };
      document.head.appendChild(script);
    });
    loads.set(plant.key, promise);
    return promise;
  };

  async function select(plant) {
    pause();
    const currentRevision = ++revision;
    active = plant;
    viewer = null;
    idMode = false;
    element("species-mode").setAttribute("aria-pressed", "false");
    element("species-mode").textContent = text("器官 ID 视图", "Organ ID view");
    element("species-index").textContent = `SPECIMEN ${String(plants.indexOf(plant) + 1).padStart(2, "0")} / ${String(plants.length).padStart(2, "0")}`;
    element("species-name").textContent = name(plant);
    element("species-latin").textContent = plant.latin;
    element("species-description").textContent = descriptions[plant.key][english ? 1 : 0];
    element("species-fallback").src = plant.image;
    element("species-fallback").alt = text(`${plant.name}成熟株`, `Mature ${plant.name_en}`);
    element("species-fallback").hidden = false;
    element("species-selection").textContent = text("点击植株可查看持久器官 ID。", "Click the plant to inspect a persistent organ ID.");
    element("species-source").textContent = `${plant.sample_key} · ${plant.source}`;
    element("species-status").textContent = text("正在载入真实生长网格…", "Loading the growth mesh…");
    element("species-play").disabled = true;
    element("species-mode").disabled = true;
    element("species-time").disabled = true;
    element("species-canvas-wrap").classList.remove("ids");
    document.querySelectorAll("#species-canvases canvas").forEach((canvas) => { canvas.hidden = true; });
    document.querySelectorAll("[data-species]").forEach((button) => {
      const chosen = button.dataset.species === plant.key;
      button.classList.toggle("on", chosen);
      button.setAttribute("aria-pressed", String(chosen));
    });
    const facts = element("species-facts");
    facts.replaceChildren();
    for (const [value, label] of [[plant.organs.n_organs, text("持久器官", "persistent organs")],
      [plant.organs.n_laterals, text("侧花梗", "laterals")], [plant.n_frames, text("网格帧", "mesh frames")]]) {
      const fact = make("div");
      fact.append(make("strong", "", value), make("span", "", label));
      facts.append(fact);
    }
    element("species-stages").replaceChildren();
    plant.stages.forEach((image, index) => {
      const button = make("button", "species-stage");
      button.type = "button";
      const thumbnail = make("img");
      thumbnail.src = image;
      thumbnail.alt = `${name(plant)} · ${stageNames[index]}`;
      thumbnail.width = 520;
      thumbnail.height = 520;
      button.append(thumbnail, make("span", "", `${String(index + 1).padStart(2, "0")} · ${stageNames[index]}`));
      button.addEventListener("click", () => { if (viewer) { pause(); viewer.setTime(index / 5); } });
      element("species-stages").append(button);
    });
    syncTime(1);
    try {
      await load(plant);
      if (currentRevision !== revision) return;
      let entry = viewers.get(plant.key);
      if (!entry) {
        const canvas = make("canvas");
        canvas.setAttribute("aria-label", text(`${plant.name}交互式三维生长模型`, `Interactive ${plant.name_en} growth model`));
        element("species-canvases").append(canvas);
        const instance = new window.PlantViewer(canvas, window.PLANT_SPECIES[plant.key], {
          seconds: 10, t: 1, azimuth: -10, zoom: 0.92,
          onStop: () => { if (active.key === plant.key) element("species-play").textContent = playLabel(); },
        });
        entry = { canvas, instance };
        viewers.set(plant.key, entry);
      }
      entry.canvas.hidden = false;
      viewer = entry.instance;
      window.__speciesViewer = viewer;
      viewer.onTime = syncTime;
      viewer.onSelect = (index) => {
        const organ = index >= 0 ? viewer.data.organs[index] : null;
        element("species-selection").textContent = organ ? `ID ${organ.id} · ${organ.type} · ` +
          text(`诞生于 g=${organ.born_t.toFixed(2)}`, `born at g=${organ.born_t.toFixed(2)}`)
          : text("点击植株可查看持久器官 ID。", "Click the plant to inspect a persistent organ ID.");
      };
      viewer.setMode(0);
      viewer.select(-1);
      viewer.setTime(1);
      element("species-fallback").hidden = true;
      element("species-play").disabled = false;
      element("species-mode").disabled = false;
      element("species-time").disabled = false;
      element("species-status").textContent = text("已载入 · 所有帧保持相同器官 ID", "Ready · organ IDs persist across frames");
    } catch (error) {
      if (currentRevision !== revision) return;
      element("species-status").textContent = text("交互网格暂不可用，已保留成熟株与六阶段图。", "Interactive mesh unavailable; the mature render and six growth stages remain available.");
      document.querySelectorAll("#species-canvases canvas").forEach((canvas) => { canvas.hidden = true; });
    }
  }

  plants.forEach((plant, index) => {
    const tab = make("button", "species-tab");
    tab.type = "button";
    tab.dataset.species = plant.key;
    tab.append(make("span", "", String(index + 1).padStart(2, "0")), make("b", "", name(plant)), make("small", "", plant.latin));
    tab.addEventListener("click", () => select(plant));
    element("species-tabs").append(tab);
    const card = make("button", "species-card");
    card.type = "button";
    card.dataset.species = plant.key;
    const image = make("img");
    image.src = plant.image;
    image.alt = text(`${plant.name}成熟株程序化渲染`, `Procedural mature ${plant.name_en}`);
    image.loading = "lazy";
    image.width = 520;
    image.height = 520;
    card.append(image, make("b", "", name(plant)), make("em", "", plant.latin),
      make("span", "", text("探索生长 ↗", "Explore growth ↗")));
    card.addEventListener("click", () => {
      select(plant);
      element("species-tabs").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    });
    element("species-gallery").append(card);
  });
  element("species-play").addEventListener("click", () => {
    if (!viewer) return;
    if (viewer.playing) pause();
    else { viewer.play(); element("species-play").textContent = text("❚❚ 暂停", "❚❚ Pause"); }
  });
  element("species-time").addEventListener("input", (event) => {
    if (viewer) { pause(); viewer.setTime(Number(event.target.value) / 1000); }
  });
  element("species-mode").addEventListener("click", () => {
    if (!viewer) return;
    idMode = !idMode;
    viewer.setMode(idMode ? 1 : 0);
    element("species-mode").setAttribute("aria-pressed", String(idMode));
    element("species-mode").textContent = idMode ? text("着色视图", "Shaded view") : text("器官 ID 视图", "Organ ID view");
    element("species-canvas-wrap").classList.toggle("ids", idMode);
  });
  const table = make("table", "species-results-table");
  const caption = make("caption", "", text("固定候选验收 · 入库 / 已处理（拒绝）", "Fixed cohorts · accepted / processed (rejected)"));
  const head = make("thead");
  const header = make("tr");
  [text("物种", "Species"), ...collection.trials.map((trial) => trial.profile)].forEach((label) => {
    const cell = make("th", "", label); cell.scope = "col"; header.append(cell);
  });
  head.append(header);
  const body = make("tbody");
  plants.forEach((plant) => {
    const row = make("tr");
    const label = make("th", "", name(plant)); label.scope = "row"; row.append(label);
    collection.trials.forEach((trial) => {
      const result = trial.species[plant.key];
      row.append(make("td", "", result ? `${result.n_accepted} / ${result.n_processed} (${result.n_rejected})` : text("未做此轮试验", "Not tested in this trial")));
    });
    body.append(row);
  });
  table.append(caption, head, body);
  element("species-results").append(table);
  const note = element("species-review-note");
  note.append(make("b", "", text("真实评审也有不稳定性。", "Real-model verdicts are not fully stable.")));
  collection.trials.forEach((trial) => {
    const retest = trial.retest;
    note.append(make("p", "", `${trial.profile} · ${trial.finished} · ` + (retest ? text(
      `${retest.n} 个入库样本复评，${retest.same_verdict} 个结论一致。`,
      `Repeat review of ${retest.n} accepted samples: ${retest.same_verdict} verdicts unchanged.`) : text("未复评。", "No repeat review."))));
  });
  const original = collection.trials.find((trial) => trial.profile === "legacy");
  const adjusted = collection.trials.find((trial) => trial.profile === "proportions-v1");
  if (original && adjusted) {
    const comparisons = plants.filter((plant) => original.species[plant.key] && adjusted.species[plant.key]).map((plant) =>
      `${name(plant)} ${original.species[plant.key].n_accepted}/${original.species[plant.key].n_processed} → ${adjusted.species[plant.key].n_accepted}/${adjusted.species[plant.key].n_processed}`);
    note.append(make("p", "", comparisons.join(" · ")));
  }
  note.append(make("p", "", text("雏菊仍非莲座结构；比例调整是实验配置，不推广为默认。模块三展示真实 API 评审、修复与拒绝日志，不包含早期的 61,000 个 mock 样本。",
    "The daisy still lacks a basal rosette. Proportion tuning remains experimental, not the default. Module 3 shows real API reviews, repairs and rejections, excluding the early 61,000 mock samples.")));
  select(plants[0]);
})();
