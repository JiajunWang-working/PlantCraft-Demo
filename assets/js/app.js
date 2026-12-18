/* Fills the showcase page from window.SITE_DATA (written by scripts/build_site.py).
 * One script serves both pages: <html lang="zh-CN"> (index.html) and <html lang="en"> (en.html). */
(function () {
  "use strict";
  const D = window.SITE_DATA;
  const fmt = window.Charts.fmt;
  const EN = (document.documentElement.lang || "").startsWith("en");
  const T = (zh, en) => (EN ? en : zh);
  const pick = (obj, key) => (EN && obj[key + "_en"] ? obj[key + "_en"] : obj[key]);

  // ---------------------------------------------------------------- helpers
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === "class") el.className = attrs[k];
      else if (k === "text") el.textContent = attrs[k];
      else if (k === "style") el.style.cssText = attrs[k];
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    }
    for (const c of children.flat()) {
      if (c === null || c === undefined || c === false) continue;
      el.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
    }
    return el;
  }
  const $ = (id) => document.getElementById(id);
  const pct = (v, d = 1) => (v * 100).toFixed(d) + "%";
  const num = (v, d = 2) => Number(v).toFixed(d);
  function img(src, alt, cls) { return h("img", { src, alt: alt || "", loading: "lazy", class: cls || "" }); }
  function figure(src, caption, cls) {
    return h("figure", null, h("div", { class: "img-frame " + (cls || "") }, img(src, caption)), caption ? h("figcaption", { text: caption }) : null);
  }
  function tabs(container, items, onPick, initial) {
    container.textContent = "";
    const buttons = items.map((it, i) => {
      const b = h("button", { type: "button" }, it.label, it.sub ? h("small", { text: it.sub }) : null);
      b.addEventListener("click", () => { buttons.forEach((x) => x.classList.remove("on")); b.classList.add("on"); onPick(i); });
      container.appendChild(b);
      return b;
    });
    buttons[initial || 0].classList.add("on");
    onPick(initial || 0);
  }
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + "s"}`;
  const tile = (label, value, note) => h("div", { class: "tile" }, h("div", { class: "label", text: label }), h("div", { class: "value", text: value }), h("div", { class: "note", text: note }));

  const TYPE = EN ? { stem: "main stem", branch: "lateral peduncle", leaf: "leaf", flower: "flower" }
    : { stem: "主茎", branch: "侧花梗", leaf: "叶", flower: "花" };
  const CODE = {
    COUNT_LATERALS: ["侧花梗数不符", "wrong number of laterals"], COUNT_FLOWERS_PER_BRANCH: ["一梗多花", "several flowers on one peduncle"],
    COUNT_BARREN_LATERAL: ["空花梗", "barren peduncle"], COUNT_BRANCH_ORDER: ["出现二级分枝", "secondary branching"],
    COUNT_MAIN_STEM: ["主茎数不符", "wrong number of main stems"], COUNT_TERMINAL_FLOWER: ["顶花不符", "terminal flower mismatch"],
    COUNT_BRANCH_ANGLE: ["分支角度越界", "branch angle out of range"], TOPO_ID_CAPACITY: ["超出 ID 编码容量", "exceeds the ID scheme"],
    TOPO_ROOT: ["根节点非法", "invalid root"], TOPO_PARENT_MISSING: ["父器官缺失", "missing parent"],
    TOPO_ID_SCHEME: ["ID 与路径不符", "ID does not match its path"], TOPO_TYPE: ["器官类型非法", "invalid organ type"],
    FLOWER_OPENS_IMMATURE: ["花苞未膨大即开放", "flower opens before swelling"], FLOWER_NOT_OPEN_AT_MATURITY: ["成熟时花未全开", "flower closed at maturity"],
    GEOM_INTERSECTION: ["器官穿模", "organs interpenetrate"], GEOM_BELOW_GROUND: ["器官钻入地面", "organ below ground"],
    GEOM_DEGENERATE: ["退化三角形", "degenerate triangles"], GEOM_NON_FINITE: ["坐标非有限值", "non-finite coordinates"],
    ORGAN_LOST: ["器官消失", "organ disappears"], ORGAN_NEVER_BORN: ["器官未出生", "organ never born"],
    ORGAN_BEFORE_PARENT: ["子器官早于父器官", "organ born before its parent"], GROWTH_NOT_MONOTONIC: ["生长不单调", "growth not monotonic"],
    CONT_JUMP: ["帧间跳变", "jump between frames"], CONT_POP_IN: ["器官突然出现", "organ pops in"], ID_LOST: ["ID 丢失", "ID lost"],
    ID_SPLIT: ["ID 分裂", "ID split"], ID_FACE_MISMATCH: ["面跨器官", "face spans organs"], ID_TOPOLOGY_CHANGED: ["器官网格连接改变", "organ connectivity changed"],
    TROPISM_ANGLE: ["茎轴偏离光源", "stem far from the light"], TROPISM_DIRECTION: ["未朝光源倾斜", "stem not leaning to the light"],
    LEAVES_TOO_SMALL: ["叶片太小", "leaves too small"], LEAVES_OVERSIZED: ["叶片过大", "leaves oversized"],
    FLOWERS_TOO_SMALL: ["花头太小", "flower heads too small"], FLOWERS_OVERSIZED: ["花头过大", "flower heads oversized"],
    HABIT_COLLAPSED: ["株型塌伏", "habit collapsed"], HABIT_SPINDLY: ["株型过于细长", "habit too spindly"], FLOWERS_DROOP: ["花头下垂", "flower heads droop"],
    PLANT_LEANING: ["整株倾斜过大", "plant leans too far"], GROWTH_REGRESSES: ["轮廓缩小", "silhouette shrinks"], GROWTH_JUMP: ["生长集中在一步", "growth in one jump"],
    STRUCTURE_SHIFTS: ["结构不连续", "structure shifts"], FLOWERING_ORDER: ["开花顺序异常", "flowering out of order"],
    PLANT_NOT_VISIBLE: ["植株不可见", "plant not visible"], REVIEW_UNAVAILABLE: ["评审不可用", "review unavailable"], REVIEW_LOW_SCORE: ["评审低分", "low review score"],
  };
  const codeName = (c) => (CODE[c] ? CODE[c][EN ? 1 : 0] : c);
  const PARAM = {
    branch_angle_deg: ["分支角度", "branch angle"], internode_length: ["节间长度", "internode length"], swell_rate: ["膨大速率", "swell rate"],
    flowering_time: ["开花时序", "flowering time"], lateral_length_ratio: ["侧花梗长度比", "lateral length ratio"], head_scale: ["花头大小", "head scale"],
    leaf_scale: ["叶片大小", "leaf scale"], leaf_angle_deg: ["叶夹角", "leaf angle"], stem_radius_scale: ["茎粗", "stem radius"],
    phototropism: ["向光性", "phototropism"], gravitropism: ["负向地性", "gravitropism"], stiffness: ["刚度", "stiffness"],
    divergence_deg: ["叶序发散角", "divergence angle"], phyllotaxis_offset_deg: ["叶序起始角", "phyllotaxis offset"], swell_onset: ["膨大起始", "swell onset"],
    lateral_onset: ["侧枝起始", "lateral onset"], lateral_stagger: ["侧枝间隔", "lateral stagger"], open_duration: ["开放历时", "opening duration"],
    stem_duration: ["主茎生长历时", "stem growth duration"], water: ["水分", "water"], light_intensity: ["光强", "light intensity"],
    gravity: ["重力", "gravity"], light_azimuth_deg: ["光照方位", "light azimuth"], light_elevation_deg: ["光照高度角", "light elevation"],
  };
  const paramName = (k) => (PARAM[k] ? PARAM[k][EN ? 1 : 0] : k);
  const CAUSE = { params: T("生长参数", "growth parameters"), grammar: T("文法（拓扑）", "grammar (topology)"), env: T("环境", "environment") };
  const RERUN = { procedural: T("回到模块 02 重新仿真（拓扑与 ID 不变）", "re-simulate in module 02 (topology and IDs unchanged)"),
    lsystem: T("回到模块 01 重新采样拓扑", "resample the topology in module 01") };
  const MEASURE = {
    head_ratio: ["花头尺寸 / 株高", "flower head size / height"], leaf_ratio: ["叶片尺寸 / 株高", "leaf size / height"], aspect: ["株型高宽比", "height / width"],
    flower_height: ["花头所在相对高度", "relative height of the heads"], lean: ["整株倾斜（相对株高）", "lean (relative to height)"],
    area_drop: ["轮廓面积回落", "silhouette area drop"], growth_step: ["单步生长占比", "largest single growth step"],
    persistence: ["相邻关键帧结构保持率", "structure kept between key frames"], bloom_gain: ["开花后花头面积增幅", "head area gain after flowering"],
    early_bloom: ["早期花头面积占比", "early head area share"], min_visible_pixels: ["最少可见像素", "fewest visible pixels"], border_touch: ["贴边比例", "border contact"],
  };
  const measureName = (k) => (MEASURE[k] ? MEASURE[k][EN ? 1 : 0] : k);
  const NOTE_ZH = {
    "branch angle outside the prompt range: reset to the middle of the range": "分支角度超出提示范围：重置到范围中点",
    "interpenetration survives parameter tuning: resample the topology": "调参后仍穿模：重新采样拓扑",
    "a leaf collides: shrink leaves and open the leaf angle": "叶片穿模：缩小叶片、加大叶夹角",
    "flower heads collide: smaller heads, wider and longer peduncles": "花头相撞：缩小花头、加大分支角、加长花梗",
    "a flower head touches an axis: lengthen and spread the peduncles": "花头碰到茎轴：加长并张开花梗",
    "axes cross: spread the branches and reduce upward curvature": "茎轴交叉：张开分支、减小向上弯曲",
    "branch angle already at the prompt limit: change the divergence angle": "分支角度已到上限：改叶序发散角",
    "organs wilt to the ground under low water: raise water": "缺水导致器官垂地：增加水分",
    "organs dip below ground: stiffen and shorten the drooping parts": "器官钻入地面：提高刚度、缩短下垂部分",
    "flowers open before the bud has swollen: swell faster and flower later": "花苞未膨大就开放：加快膨大、推迟开花",
    "flowers still closed at maturity: flower earlier and open faster": "成熟时仍未开放：提前开花、加快开放",
    "organs missing at maturity: bring branching forward": "成熟时器官未出齐：提前分枝",
    "an organ shrinks: stiffen the plant": "器官变小：提高刚度",
    "motion too fast between frames: slow the growth processes down": "帧间运动过快：放慢生长过程",
    "organs appear too large: reduce their initial size": "新器官出现时过大：减小初始尺寸",
    "weak light limits the phototropic response: raise light intensity": "光太弱限制了向光响应：提高光强",
    "stem too far from the light direction: strengthen phototropism": "茎轴离光源方向太远：增强向光性",
    "stem does not lean towards the light: strengthen phototropism": "茎未朝光源倾斜：增强向光性",
    "reviewer rejects the plant without naming a cause: resample the topology": "评审未给出具体原因：重新采样拓扑",
    "adjustments are at their bounds, resampling the topology": "可调参数都已到边界：重新采样拓扑",
  };
  /* Planner notes are English sentences joined by "; " — shown as-is (tidied) in English, translated in Chinese. */
  function noteText(rationale) {
    const parts = rationale.split("; ").filter(Boolean);
    const conflict = parts.some((p) => p.startsWith("repairs conflict on "));
    return parts.filter((p) => !(conflict && p === "resampling the topology instead")).map((part) => {
      let m = part.match(/^repairs conflict on (.+?)(; resampling the topology instead)?$/);
      if (m) {
        const fields = m[1].split(", ").map((f) => paramName(f.split(".")[1]));
        return T(`修复方向冲突（${fields.join("、")}）：不再调参，改为重新采样拓扑`, `repairs conflict on ${fields.join(", ")}: stop tuning and resample the topology`);
      }
      m = part.match(/^reviewer: (.+?) \((\w+)=([\d.]+)\)$/);
      if (m) return T(`评审意见：${measureName(m[2])} = ${m[3]}`, `reviewer: ${measureName(m[2])} = ${m[3]}`);
      m = part.match(/^(\w+) is a structural fault: resample the grammar$/);
      if (m) return T(`${codeName(m[1])}是结构性问题：重新采样文法`, `${codeName(m[1])} is a structural fault: resample the grammar`);
      if (part === "resampling the topology instead") return T("改为重新采样拓扑", "resample the topology instead");
      return EN ? part : NOTE_ZH[part] || part;
    }).join(T("；", "; "));
  }
  const frameT = (frame) => frame / 25;
  function findingText(f) {
    const ids = (f.organ_ids || []).map((o, i) => {
      const t = TYPE[(f.organ_types || [])[i]] || "";
      return T(`ID:${o}（${t}）`, `ID:${o} (${t})`);
    });
    const at = f.frame !== undefined ? T(`，growth_t = ${num(frameT(f.frame))}`, ` at growth_t = ${num(frameT(f.frame))}`) : "";
    const plain = (f.organ_ids || []).map((o) => "ID:" + o);
    switch (f.code) {
      case "GEOM_INTERSECTION":
        return T(`${ids.join(" 与 ")} 穿模，最深 ${num(f.value * 1000)} mm（容差 ${num(f.limit * 1000, 1)} mm）${at}`,
          `${ids.join(" and ")} interpenetrate by ${num(f.value * 1000)} mm (tolerance ${num(f.limit * 1000, 1)} mm)${at}`);
      case "FLOWER_OPENS_IMMATURE":
        return T(`花 ${plain.join("、")} 开始开放时膨大度只有 ${num(f.value)}（要求 ≥ ${num(f.limit)}）${at}`,
          `flower ${plain.join(", ")} starts opening at swell ${num(f.value)} (needs ≥ ${num(f.limit)})${at}`);
      case "FLOWER_NOT_OPEN_AT_MATURITY":
        return T(`成熟帧里 ${plain.join("、")} 开放度最低 ${num(f.value)}（要求 ≥ ${num(f.limit)}）`,
          `in the mature frame ${plain.join(", ")} is only ${num(f.value)} open (needs ≥ ${num(f.limit)})`);
      case "GEOM_BELOW_GROUND":
        return T(`${ids.join("、")} 最低点 z = ${num(f.value * 1000, 1)} mm（容差 ${num(-f.limit * 1000, 1)} mm）${at}`,
          `${ids.join(", ")} reaches z = ${num(f.value * 1000, 1)} mm (tolerance ${num(-f.limit * 1000, 1)} mm)${at}`);
      default: {
        const m = (f.message || "").match(/\((\w+)=([\d.]+)\)/);
        if (m) return `${measureName(m[1])} = ${m[2]}`;
        return f.message || "";
      }
    }
  }
  const snapshotLabel = (s) => s.kind ? pick(s, "name") : `g = ${num(s.growth_t, 2)}`;

  // ---------------------------------------------------------------- overview
  function overview() {
    const m1 = D.module1, m3 = D.module3;
    $("pipe-prompt").textContent = T("示例：" + D.demo.prompt.slice(0, 26) + "…", "e.g. " + D.demo.prompt_en.slice(0, 60) + "…");
    const ds = m3.dataset;
    $("pipe-dataset").textContent = ds ? T(`真实试验入库 ${fmt(ds.n_samples)} 次`, `${fmt(ds.n_samples)} real-trial acceptances`) : "";
    const organs = D.demo.report ? D.demo.report.organ_id_table.length : D.module2.stages.at(-1).n_organs;
    const box = $("hero-tiles");
    box.append(
      D.showcase ? tile(T("植物预设", "Plant presets"), String(D.showcase.plants.length),
        T("粉苞菊 · 雏菊 · 波斯菊 · 向日葵 · 矢车菊", "Chondrilla · daisy · cosmos · sunflower · cornflower")) :
        tile(T("演示株器官数", "Organs in the demo plant"), String(organs), T("主茎 1 · 侧花梗 3 · 花 4 · 叶 7", "1 stem · 3 laterals · 4 flowers · 7 leaves")),
      tile(T("拓扑搜索平均尝试", "Topology search"), T(num(m1.stats.mean_attempts, 1) + " 次", num(m1.stats.mean_attempts, 1) + " tries"),
        T(`每次 ${num(m1.stats.ms_per_graph, 1)} ms，非法拓扑全部被拒`, `on average, ${num(m1.stats.ms_per_graph, 1)} ms each; every illegal topology is rejected`)),
      tile(T("实例空间", "Instance space"), "1.2×10⁹", T("1,000 种子 × 10⁴ 参数组合 × 120 环境", "1,000 seeds × 10⁴ parameter sets × 120 environments")),
      m3.qc ? tile(T("真实 API 试验合格率", "Real API trial acceptance"), pct(m3.qc.final_acceptance_rate, 2),
        T(`${fmt(m3.qc.n_processed)} 个候选；${m3.qc.status.repaired || 0} 个修复后入库，${m3.qc.n_rejected} 个拒绝`,
          `${fmt(m3.qc.n_processed)} candidates; ${m3.qc.status.repaired || 0} accepted after repair, ${m3.qc.n_rejected} rejected`)) : "",
      tile(T("自动测试", "Automated tests"), D.tests ? String(D.tests) : "—", T("pytest，全部通过", "pytest, all passing")));
    $("generated").textContent = D.generated;
  }

  // ---------------------------------------------------------------- module 1
  function specTable(spec) {
    const range = spec.n_laterals[0] === spec.n_laterals[1] ? spec.n_laterals[0] : `${spec.n_laterals[0]} ~ ${spec.n_laterals[1]}`;
    const rows = [
      [T("物种", "Species"), T(`${spec.species_label}（${spec.species_key}）`, `${spec.latin} (${spec.species_label}, preset "${spec.species_key}")`)],
      [T("主茎数", "Main stems"), spec.n_main_stems],
      [T("侧花梗数", "Lateral peduncles"), range],
      [T("分支角度", "Branch angle"), `${spec.branch_angle_deg[0]}° ~ ${spec.branch_angle_deg[1]}°`],
      [T("每分支最多花数", "Max flowers per branch"), spec.max_flowers_per_branch],
      [T("每根侧花梗至少花数", "Min flowers per lateral"), spec.min_flowers_per_lateral],
      [T("顶花", "Terminal flower"), spec.terminal_flower ? T("有", "yes") : T("无", "no")],
      [T("最大分枝级数", "Max branch order"), spec.max_branch_order],
    ];
    return h("table", { class: "kv" }, rows.map(([k, v]) => h("tr", null, h("td", { text: k }), h("td", { text: String(v) }))));
  }

  function m1Prompts() {
    const box = $("m1-prompts");
    const tabBox = h("div", { class: "tabs" });
    const body = h("div");
    box.append(tabBox, body);
    const labels = EN ? ["Demo prompt (Chinese)", "English prompt (daisy)", "Other wording (cosmos)", "Unsupported request"]
      : ["演示提示（粉苞菊）", "英文提示（雏菊）", "另一种写法（波斯菊）", "不支持的请求"];
    tabs(tabBox, D.module1.prompts.map((p, i) => ({ label: labels[i] })), (i) => {
      const p = D.module1.prompts[i];
      body.textContent = "";
      body.appendChild(h("div", { class: "prompt-box" }, p.prompt,
        EN && p.gloss_en ? h("div", { class: "small muted", style: "margin-top:4px", text: "Translation: " + p.gloss_en }) : null));
      if (p.ok) body.appendChild(specTable(p.spec));
      else body.appendChild(h("div", { class: "error-box" }, h("b", { text: T("解析报错：", "Parser error: ") }), p.error));
    });
  }

  const RULE_TAGS = {
    "F(15)[+C]F(15)C": ["bad", T("一梗两花：违反「每分支最多 1 朵」", "two flowers: breaks “at most 1 per branch”")],
    "F(15)[+C][-C]F(15)[+C][-C]C": ["bad", T("一梗五花：文档中的典型非法例子", "five flowers: the illegal example from the spec")],
    "F(15)F(15)": ["bad", T("空花梗：没有花苞", "barren: no bud")],
    "F(15)[+B]F(15)C": ["warn", T("二级分枝：提示未允许", "secondary branch: not allowed by the prompt")],
  };
  function m1Grammar() {
    const g = D.module1.grammar;
    const box = $("m1-rules");
    box.appendChild(h("div", { class: "rule-line" }, h("span", { class: "lhs", text: "ω" }), h("span", { class: "p", text: "" }), h("span", { text: g.axiom }),
      h("span", { class: "tag chip", text: T("公理（初始串）", "axiom") })));
    for (const sym of Object.keys(g.rules)) {
      g.rules[sym].forEach(([p, rhs]) => {
        const tag = RULE_TAGS[rhs];
        box.appendChild(h("div", { class: "rule-line" }, h("span", { class: "lhs", text: sym + " →" }), h("span", { class: "p", text: num(p, 3) }), h("span", { text: rhs }),
          tag ? h("span", { class: "tag chip " + tag[0], text: tag[1] }) : null));
      });
    }
    const fin = g.finish_rules.A[0][1];
    box.appendChild(h("div", { class: "rule-line", style: "margin-top:6px" }, h("span", { class: "lhs", text: "A →" }), h("span", { class: "p", text: T("收尾", "final") }),
      h("span", { text: fin }), h("span", { class: "tag chip", text: T("展开结束时：主茎顶端 + 顶花 K", "last round: stem tip + terminal flower K") })));
    const syms = EN
      ? [["A", "main stem apex (adds one node per round)"], ["B", "lateral peduncle primordium"], ["C", "flower bud primordium"],
        ["F(x)", "internode of relative length x (F(30) = one main-stem internode)"], ["L", "leaf"], ["FLOWER(1)", "flower bud (gets a persistent ID)"],
        ["K", "terminal bud of the main stem"], ["[ ]", "push / pop: start a lateral organ"], ["+ −", "left / right side"]]
      : [["A", "主茎顶端（每轮加一节）"], ["B", "侧花梗原基"], ["C", "花苞原基"], ["F(x)", "节间，相对长度 x（F(30) = 一个标准主茎节间）"],
        ["L", "叶"], ["FLOWER(1)", "花苞（获得持久 ID）"], ["K", "主茎顶芽（顶花）"], ["[ ]", "压栈 / 出栈：开一个侧生器官"], ["+ −", "侧生器官的左右侧"]];
    const leg = $("m1-symbols");
    syms.forEach(([s, t]) => leg.appendChild(h("div", null, h("code", { text: s }), t)));
    $("m1-grammar-note").textContent = T(
      `这次采样的节数为 ${g.iterations + 1}、分枝概率 p = ${num(g.rules.A[0][0], 2)}。每次采样都会重新抽取这两个量，所以同一提示能得到不同的拓扑。`,
      `This draw has ${g.iterations + 1} nodes and branching probability p = ${num(g.rules.A[0][0], 2)}. Both are redrawn on every sample, so one prompt yields many topologies.`);
  }

  function colorString(str) {
    const box = h("div", { class: "lstring" });
    const re = /(FLOWER\(\d+\)|F\([\d.]+\)|[\[\]]|[+-]|[A-Z])/g;
    let m;
    while ((m = re.exec(str))) {
      const tok = m[1];
      const cls = tok.startsWith("FLOWER") ? "s-FLOWER" : tok.startsWith("F(") ? "s-F" : "[]+-".includes(tok) ? "s-br" : "s-" + tok;
      box.appendChild(h("span", { class: cls, text: tok }));
    }
    return box;
  }

  /* Schematic of an organ tree: main stem upright, laterals alternating left/right, flowers labelled. */
  function treeSvg(nodes, opts) {
    opts = opts || {};
    const W = opts.width || 260, H = opts.height || 300, bad = new Set(opts.bad || []);
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("class", "tree-svg");
    const add = (tag, attrs, text) => {
      const e = document.createElementNS(NS, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      if (text !== undefined) e.textContent = text;
      svg.appendChild(e);
      return e;
    };
    const kids = {};
    nodes.forEach((n) => { (kids[n.parent] = kids[n.parent] || []).push(n); });
    const root = nodes.find((n) => n.parent === null);
    const stemLen = H - 40;
    const unit = stemLen / Math.max(root.internodes, 1);
    const colorOf = (n) => (bad.has(n.id) ? "#e34948" : n.type === "flower" ? "#d17c00" : n.type === "leaf" ? "#3c9a3c" : "#55524c");
    const labels = opts.labels !== false;
    function drawAxis(n, x, y, angle, len) {
      const steps = Math.max(n.internodes, 1);
      const pts = [];
      for (let i = 0; i <= steps; i++) pts.push([x + Math.sin(angle) * (len * i) / steps, y - Math.cos(angle) * (len * i) / steps]);
      const stroke = bad.has(n.id) ? "#e34948" : "#55524c";
      add("polyline", { points: pts.map((p) => p.join(",")).join(" "), fill: "none", stroke, "stroke-width": n.type === "stem" ? 3 : 2, "stroke-linecap": "round" });
      const children = (kids[n.id] || []).slice().sort((a, b) => a.node - b.node || a.id - b.id);
      let side = 1;
      children.forEach((c) => {
        const at = pts[Math.min(c.terminal ? steps : c.node, steps)];
        if (c.type === "branch") {
          side = -side;
          const a = angle + side * 0.62;
          const l = (c.internodes * unit) * (n.type === "stem" ? 0.75 : 0.6);
          drawAxis(c, at[0], at[1], a, l);
          if (labels) add("text", { x: at[0] + Math.sin(a) * l * 0.45 + (side > 0 ? 6 : -6), y: at[1] - Math.cos(a) * l * 0.45, "text-anchor": side > 0 ? "start" : "end" }, "ID:" + c.id);
        } else if (c.type === "leaf") {
          const s = c.node % 2 ? 1 : -1;
          const lx = at[0] + s * 13, ly = at[1] - 5;
          const leaf = add("ellipse", { cx: (at[0] + lx) / 2, cy: (at[1] + ly) / 2, rx: 7, ry: 2.6, fill: colorOf(c), transform: `rotate(${s * -20} ${(at[0] + lx) / 2} ${(at[1] + ly) / 2})` });
          const title = document.createElementNS(NS, "title");
          title.textContent = T("叶", "leaf") + " ID:" + c.id;
          leaf.appendChild(title);
        } else if (c.type === "flower") {
          const fx = c.terminal ? at[0] + Math.sin(angle) * 6 : at[0] + side * 8;
          const fy = c.terminal ? at[1] - Math.cos(angle) * 6 : at[1] - 4;
          add("circle", { cx: fx, cy: fy, r: 5.5, fill: colorOf(c), stroke: "#fff", "stroke-width": 1.5 });
          if (labels) add("text", { x: fx + 8, y: fy + 4, class: "lbl" }, String(c.id));
        }
      });
    }
    add("line", { x1: 20, x2: W - 20, y1: H - 18, y2: H - 18, stroke: "#c3c2b7", "stroke-width": 1 });
    drawAxis(root, W / 2, H - 18, 0, stemLen);
    if (labels) add("text", { x: W / 2 + 6, y: H - 24 }, "ID:0");
    return svg;
  }

  function m1Search() {
    const seeds = D.module1.seeds;
    tabs($("m1-seed-tabs"), seeds.map((s) => ({ label: T("种子 ", "Seed ") + s.seed, sub: T(`尝试 ${s.search.attempts} 次`, `${s.search.attempts} ${s.search.attempts === 1 ? "try" : "tries"}`) })), (i) => {
      const s = seeds[i];
      const list = $("m1-attempts");
      list.textContent = "";
      const all = s.rejected.concat([s.accepted]);
      all.forEach((a, k) => {
        const ok = k === all.length - 1;
        const thumb = h("div", { class: "thumb" });
        if (ok) thumb.appendChild(img(s.image, T("被接受的拓扑", "accepted topology"), "img-frame"));
        else if (a.image) thumb.appendChild(img(a.image, T("被拒绝的拓扑", "rejected topology"), "img-frame"));
        else if (a.tree) thumb.appendChild(treeSvg(a.tree, { width: 96, height: 96, labels: false, bad: a.organs }));
        const sum = a.summary;
        list.appendChild(h("div", { class: "attempt " + (ok ? "accepted" : "rejected") },
          h("div", { class: "idx" }, h("b", { text: T("第 " + (a.attempt + 1) + " 次", "Try " + (a.attempt + 1)) }),
            T(`${a.iterations + 1} 节 · p=${num(a.p_branch, 2)}`, `${a.iterations + 1} nodes · p=${num(a.p_branch, 2)}`)),
          h("div", { class: "body" },
            h("div", { class: "chips", style: "margin-bottom:4px" },
              ok ? h("span", { class: "chip ok status-ok", text: T("接受", "accepted") }) : a.codes.map((c) => h("span", { class: "chip bad status-bad", text: codeName(c) })),
              sum ? h("span", { class: "chip", text: T(`侧花梗 ${sum.n_laterals} · 花 ${sum.counts.flower} · 叶 ${sum.counts.leaf}`,
                `${plural(sum.n_laterals, "lateral")} · ${plural(sum.counts.flower, "flower")} · ${plural(sum.counts.leaf, "leaf", "leaves")}`) }) : null),
            colorString(a.string)),
          thumb));
      });
      const acc = $("m1-accepted");
      acc.textContent = "";
      const reasons = Object.entries(s.search.rejections).map(([c, n]) => codeName(c) + " " + n);
      acc.append(
        h("h4", { text: T(`接受的器官图（种子 ${s.seed}，拓扑签名 ${s.signature}）`, `Accepted organ graph (seed ${s.seed}, signature ${s.signature})`) }),
        h("div", { class: "seed-figs" },
          h("figure", null, treeSvg(s.accepted.tree, { width: 240, height: 330 }),
            h("figcaption", { text: T("器官图示意（数字为花的 ID，悬停叶片看叶 ID）", "Schematic (numbers are flower IDs; hover a leaf for its ID)") })),
          figure(s.image, T("成熟株着色渲染", "Mature plant, shaded")),
          figure(s.image_ids, T("器官 ID 视图", "Organ ID view"))),
        h("p", { class: "small muted", style: "margin:10px 0 0" }, T(
          `约束检查：单根、无环、父节点存在、类型合法、ID 与路径一致、侧花梗数、每分支花数、空梗、分枝级数、顶花。本次拒绝原因统计：${reasons.join("，") || "无（第一次即合法）"}。`,
          `Checks: single root, no cycles, parents exist, legal organ types, IDs match their paths, lateral count, flowers per branch, barren peduncles, branch order, terminal flower. Rejections for this seed: ${reasons.join(", ") || "none (legal on the first try)"}.`)));
    });
  }

  function m1Stats() {
    const st = D.module1.stats;
    $("m1-stat-tiles").append(
      tile(T("平均尝试次数", "Mean tries"), num(st.mean_attempts, 2), T(`最多 ${st.max_attempts} 次`, `at most ${st.max_attempts}`)),
      tile(T("每次生成耗时", "Time per graph"), num(st.ms_per_graph, 1) + " ms", T("单核，含所有被拒的尝试", "one core, including all rejected tries")),
      tile(T("一次即合法", "Legal on the first try"), pct((st.attempts_hist["1"] || 0) / st.n_seeds), T("其余都经过拒绝重采样", "the rest went through rejection and resampling")),
      tile(T("拓扑多样性", "Topology diversity"), fmt(st.range_unique_topologies),
        T("1,000 个种子（2~5 根侧花梗的提示）中不同拓扑数", "distinct topologies in 1,000 seeds (prompt with 2–5 laterals)")));
    window.Charts.bars($("m1-chart-rejections"), {
      title: T("被拒绝的原因", "Why candidates were rejected"),
      subtitle: T("1,000 个种子的全部被拒尝试，一次尝试可同时违反多条", "all rejected tries over 1,000 seeds; one try can break several rules"),
      rows: Object.entries(st.rejections).map(([c, v]) => ({ label: codeName(c), value: v, note: T("次", "times") })),
      labelWidth: EN ? 200 : 120, unit: T("次", "times"), labelHeader: T("原因", "Reason"), valueHeader: T("次数", "Count"),
    });
    const buckets = [["1", [1, 1]], ["2", [2, 2]], ["3", [3, 3]], ["4", [4, 4]], ["5", [5, 5]], ["6–10", [6, 10]], ["11–20", [11, 20]], [">20", [21, 1e9]]];
    window.Charts.columns($("m1-chart-attempts"), {
      title: T("找到合法拓扑所需的尝试次数", "Tries needed to find a legal topology"), subtitle: T("每个种子一个计数", "one count per seed"),
      rows: buckets.map(([label, [a, b]]) => ({ label, value: Object.entries(st.attempts_hist).reduce((s, [k, v]) => s + (+k >= a && +k <= b ? v : 0), 0) })),
      xLabel: T("尝试次数", "tries"), unit: T("个种子", "seeds"), xName: T("尝试 ", "tries: "), labelHeader: T("尝试次数", "Tries"), valueHeader: T("种子数", "Seeds"),
    });
  }

  // ---------------------------------------------------------------- module 2
  function m2Viewer() {
    const data = window.PLANT_DEMO;
    const stage = $("viewer-stage");
    const playLabel = T("▶ 播放", "▶ Play"), pauseLabel = T("❚❚ 暂停", "❚❚ Pause");
    let viewer;
    try {
      viewer = new window.PlantViewer($("viewer-canvas"), data, { labels: $("viewer-labels"), seconds: 10, azimuth: -10, t: 1, zoom: 0.92,
        onStop: () => { $("viewer-play").textContent = playLabel; } });
    } catch (e) {
      $("viewer-fallback").style.display = "flex";
      console.error(e);
      return;
    }
    const slider = $("viewer-time"), readout = $("viewer-readout"), hud = $("viewer-hud");
    const stageBtns = [];
    const snapshots = D.module2.stages;
    snapshots.forEach((snapshot) => {
      const frame = data.times.findIndex((g) => g >= snapshot.growth_t - 1e-8);
      const b = h("button", { type: "button", text: snapshotLabel(snapshot), onclick: () => {
        viewer.pause();
        $("viewer-play").textContent = playLabel;
        viewer.setTime(frame / (data.n_frames - 1));
      } });
      stageBtns.push(b);
      $("viewer-stages").appendChild(b);
    });
    const organCard = $("viewer-organ");
    const listButtons = [];
    function stateAt(o, t) {
      const f = t * (data.n_frames - 1), i0 = Math.floor(f), i1 = Math.min(data.n_frames - 1, i0 + 1), w = f - i0;
      const out = {};
      for (const k in o.states) {
        const a = o.states[k][i0], b = o.states[k][i1];
        out[k] = a === null ? (b === null || w < 0.5 ? null : b) : b === null ? a : a + (b - a) * w;
      }
      return out;
    }
    const STATE = {
      length: [T("长度", "length"), (v) => num(v * 100, 1) + " cm"], radius: [T("基部半径", "base radius"), (v) => num(v * 1000, 2) + " mm"],
      insertion_angle_deg: [T("实测分支角", "measured branch angle"), (v) => num(v, 1) + "°"], width: [T("宽度", "width"), (v) => num(v * 100, 2) + " cm"],
      bud: [T("花苞发育", "bud development"), (v) => num(v, 2)], swell: [T("膨大度", "swell"), (v) => num(v, 2)], open: [T("开放度", "opening"), (v) => num(v, 2)],
    };
    function renderOrgan() {
      organCard.textContent = "";
      const k = viewer.selected;
      if (k < 0) {
        organCard.append(h("h4", { text: T("选中一个器官", "Select an organ") }),
          h("p", { class: "small muted", text: T("点击植株，或从下面的列表选择；再点一次取消。", "Click the plant or pick from the list below; click again to clear.") }));
      } else {
        const o = data.organs[k];
        const st = stateAt(o, viewer.t);
        const parent = o.parent === null ? "" : T(" · 父器官 ID:", " · parent ID:") + o.parent;
        organCard.append(
          h("div", { class: "big" }, h("span", { class: "swatch", style: `background:rgb(${o.color.join(",")})` }), `ID:${o.id}`),
          h("div", { class: "small", style: "color:var(--ink-2);margin-bottom:6px", text: `${TYPE[o.type]}${parent}${o.terminal ? T(" · 顶生", " · terminal") : ""}` }),
          h("table", { class: "kv" },
            h("tr", null, h("td", { text: T("出生时刻", "Born at") }), h("td", { text: o.born_t <= 0 ? T("一开始就存在", "present from the start") : "growth_t = " + num(o.born_t) })),
            h("tr", null, h("td", { text: T("网格", "Mesh") }), h("td", { text: T(`${o.vertices} 顶点 · ${o.faces} 面（每帧相同）`, `${o.vertices} vertices · ${o.faces} faces (same in every frame)`) })),
            Object.keys(st).map((key) => h("tr", null, h("td", { text: STATE[key][0] }), h("td", { text: st[key] === null ? T("尚未出生", "not born yet") : STATE[key][1](st[key]) })))));
      }
      const list = h("div", { class: "organ-list" });
      listButtons.length = 0;
      data.organs.forEach((o, i) => {
        const b = h("button", { type: "button", class: (i === k ? "on " : "") + (viewer.organVisible[i] ? "" : "unborn"), title: TYPE[o.type],
          onclick: () => viewer.select(i === viewer.selected ? -1 : i) }, h("i", { style: `background:rgb(${o.color.join(",")})` }), String(o.id));
        listButtons.push(b);
        list.appendChild(b);
      });
      organCard.appendChild(list);
    }
    viewer.onSelect = renderOrgan;
    viewer.onTime = (t) => {
      slider.value = Math.round(t * 1000);
      readout.textContent = `g = ${num(t, 3)}`;
      let cur = 0;
      snapshots.forEach((snapshot, i) => { if (snapshot.growth_t <= t + 1e-6) cur = i; });
      stageBtns.forEach((b, i) => b.classList.toggle("on", i === cur));
      const alive = Array.from(viewer.organVisible).reduce((a, b) => a + b, 0);
      hud.textContent = "";
      hud.append(T(`已出生器官 ${alive} / ${data.organs.length}`, `organs born ${alive} / ${data.organs.length}`));
      if (viewer.selected >= 0) renderOrgan();
      else listButtons.forEach((b, i) => b.classList.toggle("unborn", !viewer.organVisible[i]));
    };
    viewer.setTime(1);
    renderOrgan();
    slider.addEventListener("input", () => { viewer.pause(); $("viewer-play").textContent = playLabel; viewer.setTime(slider.value / 1000); });
    $("viewer-play").addEventListener("click", () => {
      if (viewer.playing) { viewer.pause(); $("viewer-play").textContent = playLabel; }
      else { viewer.play(); $("viewer-play").textContent = pauseLabel; }
    });
    $("viewer-mode").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      $("viewer-mode").querySelectorAll("button").forEach((x) => x.classList.remove("on"));
      b.classList.add("on");
      const mode = +b.dataset.mode;
      stage.classList.toggle("ids", mode === 1);
      viewer.setMode(mode);
    }));
    $("viewer-labels-toggle").addEventListener("change", (e) => { viewer.showLabels = e.target.checked; viewer.draw(); });
    window.__viewer = viewer;
  }

  function m2Stages() {
    const box = $("m2-stages");
    D.module2.stages.forEach((s) => box.appendChild(h("div", { class: "stage-card" },
      img(s.image, snapshotLabel(s)), img(s.image_ids, snapshotLabel(s) + " · " + T("器官 ID", "organ IDs")),
      h("div", { class: "cap" }, h("b", { text: snapshotLabel(s) }),
        h("span", { text: T(`已出生 ${s.alive}/${s.n_organs}`, `${s.alive}/${s.n_organs} organs born`) })))));
  }

  function m2Curves() {
    const c = D.module2.curves;
    window.Charts.lines($("m2-chart-curves"), {
      title: T("各生长过程的进度", "Progress of each growth process"),
      subtitle: T("演示株；长度按成熟时长度归一化，花苞膨大与开放取 4 朵花的平均", "demo plant; lengths normalised by their mature value, swelling and opening averaged over the 4 flowers"),
      x: c.t, xName: "growth_t", xLabel: T("growth_t（归一化生长时间）", "growth_t (normalised growth time)"), yMax: 1, yFormat: (v) => num(v, 2), height: 280,
      series: [{ name: T("主茎伸长", "stem elongation"), values: c.stem }, { name: T("侧花梗伸长", "lateral elongation"), values: c.laterals },
        { name: T("花苞膨大", "bud swelling"), values: c.swell }, { name: T("花朵开放", "flower opening"), values: c.open }],
      markers: D.module2.stages.map((s) => ({ x: s.growth_t, label: num(s.growth_t, 2) })),
    });
  }

  function variantCard(v, metrics) {
    return h("div", { class: "variant" }, img(v.image, pick(v, "title")),
      h("div", { class: "cap" }, h("b", { text: pick(v, "title") }), h("div", { class: "sub", text: pick(v, "sub") }),
        metrics.map(([label, value]) => h("div", { class: "metric" }, h("span", { text: label }), h("b", { text: value })))));
  }
  function m2Variants() {
    const t = $("m2-tropism");
    D.module2.tropism.forEach((v) => t.appendChild(variantCard(v, [
      [T("茎轴与光源夹角", "stem axis to light"), num(v.light_angle_apical_deg, 1) + "°"],
      [T("茎轴偏离竖直", "lean from vertical"), num(v.lean_from_vertical_deg, 1) + "°"],
      [T("光源天顶角", "light zenith angle"), num(v.light_zenith_deg, 0) + "°"],
    ])));
    const e = $("m2-env");
    D.module2.environment.forEach((v) => e.appendChild(variantCard(v, [
      [T("主茎长度", "stem length"), num(v.stem_length_cm, 1) + " cm"],
      [T("侧花梗顶端平均高度", "mean lateral tip height"), num(v.lateral_tip_height_cm, 1) + " cm"],
      [T("叶片平均长度", "mean leaf length"), num(v.leaf_length_cm, 1) + " cm"],
    ])));
  }

  function m2Organs() {
    const rep = D.demo.report;
    const box = $("m2-organs");
    if (!rep) { box.textContent = T("未找到演示验收报告。", "Demo acceptance report not found."); return; }
    const heads = EN ? ["Organ ID", "Type", "Born at growth_t", "Vertices", "Frames present / 181", "Present from birth on"]
      : ["器官 ID", "类型", "出生时刻 growth_t", "顶点数", "出现帧数 / 181", "出生后一直存在"];
    box.appendChild(h("table", { class: "data" },
      h("tr", null, heads.map((t, i) => h("th", { class: i >= 2 ? "num" : "", text: t }))),
      rep.organ_id_table.map((o) => h("tr", null,
        h("td", { text: String(o.id) }), h("td", { text: TYPE[o.type] }), h("td", { class: "num", text: num(o.born_growth_t, 3) }),
        h("td", { class: "num", text: String(o.vertices) }), h("td", { class: "num", text: String(o.frames_present) }),
        h("td", { class: "num" }, h("span", { class: o.present_until_end ? "chip ok status-ok" : "chip bad status-bad",
          text: o.present_until_end ? T("是", "yes") : T("否", "no") }))))));
  }

  function m2Video() {
    const v = $("m2-video");
    const src = EN ? D.video_en || D.video : D.video;
    if (src) v.src = src;
    else v.replaceWith(h("p", { class: "muted", text: T("未找到演示视频（先运行 python -m plantcraft demo）。", "Demo video not found (run python -m plantcraft demo first).") }));
  }

  // ---------------------------------------------------------------- module 3
  function m3Fsm() {
    const svg = $("m3-fsm");
    const NS = "http://www.w3.org/2000/svg";
    const add = (tag, attrs, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text !== undefined) e.textContent = text; svg.appendChild(e); return e; };
    const defs = add("defs", {});
    const marker = document.createElementNS(NS, "marker");
    for (const [k, v] of Object.entries({ id: "arr", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" })) marker.setAttribute(k, v);
    const mp = document.createElementNS(NS, "path"); mp.setAttribute("d", "M0,0L10,5L0,10z"); mp.setAttribute("fill", "#898781"); marker.appendChild(mp); defs.appendChild(marker);
    const nodes = [
      ["LSYSTEM", T("模块 01", "module 01"), T("生成拓扑", "generate topology"), 20, "var(--m1)"],
      ["PROCEDURAL", T("模块 02", "module 02"), T("仿真 26 帧", "simulate 26 frames"), 210, "var(--m2)"],
      ["HARD_RULES", T("第一层", "layer 1"), T("硬规则校验", "hard rules"), 400, "var(--m3)"],
      ["VLM_REVIEW", T("第二层", "layer 2"), T("关键帧评审", "key-frame review"), 590, "var(--m3)"],
      ["ACCEPT", T("入库", "store"), T("6 个关键帧", "6 key frames"), 800, "var(--good)"]];
    const y = 30, w = 170, hgt = 62;
    nodes.forEach(([id, a, b, x, color]) => {
      add("rect", { x, y, width: w, height: hgt, rx: 10, fill: "#fff", stroke: "rgba(11,11,11,0.18)" });
      add("rect", { x, y, width: 5, height: hgt, rx: 2, fill: color });
      add("text", { x: x + 16, y: y + 24, class: "sub" }, a + " · " + id);
      add("text", { x: x + 16, y: y + 46, "font-weight": 600 }, b);
    });
    const line = (d, label, lx, ly, anchor) => { add("path", { d, fill: "none", stroke: "#898781", "stroke-width": 1.5, "marker-end": "url(#arr)" }); if (label) add("text", { x: lx, y: ly, class: "sub", "text-anchor": anchor || "middle" }, label); };
    line(`M${20 + w},${y + 31}H208`); line(`M${210 + w},${y + 31}H398`);
    line(`M${400 + w},${y + 31}H588`, T("通过", "pass"), 580, y + 24, "end"); line(`M${590 + w},${y + 31}H798`, T("通过", "pass"), 790, y + 24, "end");
    const ry = 170;
    add("rect", { x: 380, y: ry, width: 400, height: 58, rx: 10, fill: "#fff8f3", stroke: "rgba(235,104,52,0.5)" });
    add("text", { x: 400, y: ry + 24, "font-weight": 600 }, T("诊断与修复 REPAIR", "Diagnose and repair · REPAIR"));
    add("text", { x: 400, y: ry + 44, class: "sub" }, T("归因：文法 / 参数 / 环境 → 生成修复计划 → 夹在合法范围内应用",
      "cause: grammar / parameters / environment → plan → apply within legal bounds"));
    line(`M485,${y + hgt}V${ry - 2}`, T("不通过", "fail"), 492, 128, "start");
    line(`M675,${y + hgt}V${ry - 2}`, T("不通过", "fail"), 682, 128, "start");
    line(`M380,${ry + 29}H295V${y + hgt + 2}`, T("参数 / 环境", "parameters / environment"), 300, 150, "start");
    line(`M380,${ry + 40}H105V${y + hgt + 2}`, T("文法：换拓扑种子", "grammar: new topology seed"), 110, 150, "start");
    add("text", { x: 800, y: ry + 24, class: "sub" }, T("修复超过 5 次仍不合格 → 拒绝", "still failing after 5 repairs → reject"));
    add("text", { x: 800, y: ry + 44, class: "sub" }, T("评审不可用 → 按不通过处理", "review unavailable → counts as a fail"));
  }

  const RULE_CATS = [
    ["topology", T("拓扑与数目", "Topology and counts"),
      EN ? ["single root, no cycles, parents exist, legal types", "IDs match their topological paths", "main stems, laterals, flowers per branch, barren peduncles, branch order", "branch angles measured on the simulated skeleton"]
        : ["单根、无环、父节点存在、类型合法", "ID 与拓扑路径一致", "主茎数、侧花梗数、每分支花数、空梗、分枝级数", "在仿真骨架上实测分支角度"],
      (m) => T(`实测分支角 ${num(m.branch_angle_min_deg, 1)}°–${num(m.branch_angle_max_deg, 1)}°，器官 ${m.n_organs} 个`,
        `measured branch angles ${num(m.branch_angle_min_deg, 1)}°–${num(m.branch_angle_max_deg, 1)}°, ${m.n_organs} organs`)],
    ["temporal", T("时序", "Timing"),
      EN ? ["growth_t strictly increasing", "organs never vanish; children not before parents", "length, radius, swelling, opening never decrease", "no opening before 80 % swelling; all open at maturity"]
        : ["growth_t 严格递增", "器官出现后不消失，子器官不早于父器官", "长度、半径、膨大、开放单调不减", "膨大到 80% 前不得开放；成熟时全部开放"],
      (m) => T(`${m.n_frames} 帧，提前开放的花 ${m.n_premature_flowers} 朵`, `${m.n_frames} frames, ${m.n_premature_flowers} premature flowers`)],
    ["correspondence", T("跨帧对应", "Cross-frame correspondence"),
      EN ? ["every ID is in the organ graph and never drops out", "no face spans two organs; vertex blocks contiguous", "per-organ connectivity fingerprint identical in every frame", "vertex speed between frames, size of newborn organs"]
        : ["ID 都属于器官图、帧间不丢失", "面不跨器官、顶点成块", "每个器官的连接关系逐帧指纹一致", "相邻帧顶点速度、新生器官尺寸"],
      (m) => T(`最大顶点速度 ${num(m.max_vertex_speed, 2)} 株高/单位时间（上限 6），新生器官最大 ${num(m.max_birth_size * 100, 2)}% 株高`,
        `max vertex speed ${num(m.max_vertex_speed, 2)} plant heights per unit time (limit 6); largest newborn organ ${num(m.max_birth_size * 100, 2)} % of height`)],
    ["geometry", T("几何", "Geometry"),
      EN ? ["finite coordinates, no degenerate triangles", "nothing below the ground", "no interpenetration between organs (capsule proxies + joint exemption)"]
        : ["坐标有限、无退化三角形", "不钻入地面", "器官之间不穿模（胶囊体近似 + 关节豁免）"],
      (m) => T(`穿模 ${m.n_colliding_pairs} 对，退化面 ${m.n_degenerate_faces} 个，最低点 ${num(m.min_z_m * 1000, 1)} mm`,
        `${m.n_colliding_pairs} colliding pairs, ${m.n_degenerate_faces} degenerate faces, lowest point ${num(m.min_z_m * 1000, 1)} mm`)],
    ["tropism", T("向性", "Tropism"),
      EN ? ["angle between mature stem axis and light", "the stem must lean towards the light", "evaluated with the real trial validator configuration"]
        : ["测量成熟株茎轴与光源夹角", "主茎须朝光源一侧倾斜", "按真实试验的校验配置判定"],
      (m) => T(`夹角 ${num(m.tropism_light_angle_apical_deg, 1)}°（光源天顶角 ${num(m.tropism_light_zenith_deg, 0)}°）`,
        `${num(m.tropism_light_angle_apical_deg, 1)}° to the light (light zenith angle ${num(m.tropism_light_zenith_deg, 0)}°)`)],
  ];
  function m3Rules() {
    const hard = D.module3.hard;
    const box = $("m3-rules");
    RULE_CATS.forEach(([key, title, items, metric]) => {
      const ok = hard.categories[key];
      box.appendChild(h("div", { class: "rule-cat" }, h("h4", { text: title }),
        h("div", { class: "state" }, h("span", { class: ok ? "chip ok status-ok" : "chip bad status-bad", text: ok ? T("真实入库样本通过", "stored API sample passes") : T("未通过", "fails") })),
        h("ul", null, items.map((t) => h("li", { text: t }))),
        h("p", { class: "small muted", style: "margin:8px 0 0", text: metric(hard.metrics) })));
    });
  }

  function m3Review() {
    const panels = D.module3.reviewer.panels;
    tabs($("m3-review-tabs"), panels.map((panel) => ({ label: EN ? panel.name_en : panel.name, sub: panel.profile })), (index) => {
      const panel = panels[index], review = panel.review;
      const grid = $("m3-review-grid"), result = $("m3-review-result");
      grid.textContent = "";
      [0, 1].forEach((view) => panel.images.filter((image) => image.view === view).forEach((image) =>
        grid.appendChild(figure(image.src, `g=${num(image.growth_t, 2)} · ${image.azimuth}°`))));
      result.textContent = "";
      result.append(
        h("div", { class: "chips" },
          h("span", { class: "chip ok", text: T("真实 API 评审通过", "Real API review passed") }),
          h("span", { class: "chip", text: review.backend })),
        h("p", { class: "small", text: `${panel.key} · ${panel.profile}` }),
        h("div", { class: "scores" }, [["structure", T("结构合理性", "Structure")], ["coherence", T("生长连贯性", "Coherence")], ["realism", T("视觉真实度", "Realism")]].map(([key, label]) =>
          h("div", { class: "score" }, h("div", { class: "label", text: label }),
            h("div", { class: "value", text: num(review.scores[key], 1) }),
            h("div", { class: "meter" }, h("i", { style: `width:${review.scores[key] * 10}%` }),
              h("em", { style: `left:${review.threshold * 10}%` }))))),
        h("p", { class: "small muted", text: T(`每项满分 10，通过阈值 ${review.threshold}。评分为归档的模型回答，不是启发式扣分。`,
          `Scores are archived model responses out of 10, with threshold ${review.threshold}; not heuristic deductions.`) }),
        h("h4", { text: T("模型评审原文", "Archived model rationale") }),
        h("p", { class: "small", text: review.rationale }),
        h("ul", null, review.issues.map((issue) => h("li", { class: "small", text: `${codeName(issue.code)}: ${issue.message}` }))));
    });
    $("m3-request").append(
      h("p", { class: "small", text: T("左侧图片根据入库参数重渲染，评分与模型原文直接读取 reviews.jsonl / 样本元数据；网页构建及浏览不重新调用模型。修复案例包含未入库的失败尝试，其日志不会用其他植株图片代替。",
        "Images are re-rendered from stored accepted parameters; scores and model text come from archived reviews and metadata. Building or browsing makes no API calls. Failed repair attempts retain their logs without substituting images from other plants.") }),
      h("a", { href: D.module3.archive, download: "module3-api-results.json", text: T("下载真实 API 结果与修复日志（JSON）", "Download archived API results and repair traces (JSON)") }));
  }

  function m3Cases() {
    const cases = D.module3.cases;
    const statusLabel = (status) => status === "repaired" ? T("修复后入库", "Accepted after repair") : T("最终拒绝", "Rejected");
    tabs($("m3-case-tabs"), cases.map((item) => {
      const plant = D.showcase.plants.find((entry) => entry.key === item.species);
      return { label: `${EN ? plant.name_en : plant.name} · ${statusLabel(item.status)}`, sub: item.profile };
    }), (index) => {
      const item = cases[index], box = $("m3-case");
      box.textContent = "";
      box.append(
        h("div", { class: "case-head" }, h("h4", { text: item.key }),
          h("span", { class: `chip ${item.status === "repaired" ? "ok" : "bad"}`, text: statusLabel(item.status) }),
          h("span", { class: "chip", text: T(`${item.n_repairs} 次修复 · ${item.profile}`, `${item.n_repairs} repairs · ${item.profile}`) })),
        h("p", { class: "small muted", text: T("以下按实际调用顺序展示归档记录；硬规则未通过时不会调用 VLM。LLM 不可用而回退规则规划器时，也按原日志标明。",
          "Archived attempts in order. VLM review is skipped when hard rules fail; any rule-planner fallback is identified exactly as logged.") }));
      item.attempts.forEach((attempt, attemptIndex) => {
        const logged = item.reviews.find((entry) => entry.attempt === attemptIndex);
        const repair = item.repair_history.find((entry) => entry.attempt === attemptIndex);
        const card = h("div", { class: "att " + (attemptIndex === item.attempts.length - 1 && item.status === "repaired" ? "final" : "failed") },
          h("div", { class: "att-head" }, h("b", { text: T(`第 ${attemptIndex + 1} 次生成`, `Attempt ${attemptIndex + 1}`) }),
            h("span", { class: `chip ${attempt.hard_passed ? "ok" : "bad"}`, text: attempt.hard_passed ? T("硬规则通过", "Hard rules passed") : T("硬规则失败", "Hard rules failed") })));
        if (logged) {
          const review = logged.review;
          card.append(h("p", { class: "small", text: `${review.backend} · ${review.passed ? T("通过", "Passed") : T("不通过", "Failed")} · ` +
            Object.entries(review.scores).map(([key, score]) => `${key} ${score}`).join(" · ") }),
          h("p", { class: "small", text: review.rationale }));
        } else {
          card.append(h("p", { class: "small muted", text: T("此轮未调用视觉评审（硬规则未通过）。", "No visual review this attempt (hard rules failed).") }));
        }
        if (repair) {
          card.append(
            h("h5", { text: T("定位问题", "Findings") }),
            h("ul", null, repair.findings.map((finding) => h("li", { class: "small", text: `${codeName(finding.code)} · ${finding.message}` }))),
            h("h5", { text: `${repair.plan.planner} · ${repair.plan.cause} → ${repair.plan.rerun_from}` }),
            h("p", { class: "small", text: repair.plan.rationale }),
            h("pre", { class: "code", text: JSON.stringify({ actions: repair.plan.actions, changes: repair.changes,
              ...(repair.topology_seed !== undefined ? { topology_seed: repair.topology_seed } : {}) }, null, 2) }));
        }
        box.append(card);
      });
      if (item.reject_reason) box.append(h("p", { class: "small", text: T("拒绝原因：", "Rejection reason: ") + item.reject_reason }));
    });
  }

  function m3Qc() {
    const data = D.module3, quality = data.qc;
    $("m3-qc-desc").textContent = T(
      `来自两批已完成的真实 API 试验，共 ${quality.n_processed} 个候选、${quality.n_accepted} 个入库、${quality.n_rejected} 个拒绝。两批是不同参数配置的独立试验，合计是调用工作量，不是去重后的植物数；不包含旧的 61,000 个 mock 样本。`,
      `Two completed real-API trials: ${quality.n_processed} candidates, ${quality.n_accepted} accepted, ${quality.n_rejected} rejected. Profiles are independent experiments; the aggregate counts trial work, not unique plants. The old 61,000 mock samples are excluded.`);
    $("m3-qc-tiles").append(
      tile(T("首次即通过", "First-pass acceptance"), pct(quality.first_pass_rate), T(`${quality.status.accepted || 0} 个候选`, `${quality.status.accepted || 0} candidates`)),
      tile(T("修复后入库", "Accepted after repair"), fmt(quality.status.repaired || 0), T("真实闭环日志", "Archived real API loop")),
      tile(T("最终合格率", "Final acceptance"), pct(quality.final_acceptance_rate, 2), T(`${quality.n_rejected} 个拒绝，全部保留统计`, `${quality.n_rejected} rejected, all counted`)),
      tile(T("真实 API 调用", "Real API calls"), fmt(quality.api.calls || 0), T(`平均每候选 ${num(quality.seconds_per_sample, 1)} 秒（含网络等待）`, `${num(quality.seconds_per_sample, 1)} s/candidate including network waits`)));
    const table = h("table", { class: "data" }, h("thead", null, h("tr", null,
      [T("试验配置", "Profile"), T("物种", "Species"), T("处理", "Processed"), T("入库", "Accepted"), T("拒绝", "Rejected")].map((label) => h("th", { text: label })))),
      h("tbody", null, data.cohorts.map((cohort) => h("tr", null,
        [cohort.profile, cohort.species, cohort.n_processed, cohort.n_accepted, cohort.n_rejected].map((value) => h("td", { text: String(value) }))))));
    $("m3-qc-desc").after(h("div", { style: "overflow-x:auto;margin-bottom:16px" }, table));
    window.Charts.bars($("m3-chart-codes"), {
      title: T("初次失败问题代码", "Initial failure codes"), rows: Object.entries(quality.initial_failure_codes).map(([code, value]) => ({ label: codeName(code), value })),
      labelWidth: EN ? 180 : 130, unit: T("次", "occurrences"), height: 280,
    });
    window.Charts.columns($("m3-chart-repairs"), {
      title: T("修复次数分布（含拒绝）", "Repair counts (including rejected)"),
      rows: Object.entries(quality.repairs_per_sample).map(([label, value]) => ({ label, value })), height: 190,
    });
    window.Charts.bars($("m3-chart-causes"), {
      title: T("真实修复归因", "Logged repair causes"),
      rows: Object.entries(quality.repair_causes).map(([cause, value]) => ({ label: CAUSE[cause] || cause, value })),
      labelWidth: EN ? 160 : 110,
    });
  }

  // ---------------------------------------------------------------- nav highlight
  function nav() {
    const links = Array.from(document.querySelectorAll("#nav a[href^='#']"));
    const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
    const onScroll = () => {
      let cur = 0;
      sections.forEach((s, i) => { if (s.getBoundingClientRect().top < 120) cur = i; });
      links.forEach((a, i) => a.classList.toggle("active", i === cur));
    };
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  overview();
  m1Prompts(); m1Grammar(); m1Search(); m1Stats();
  m2Viewer(); m2Stages(); m2Curves(); m2Variants(); m2Organs(); m2Video();
  m3Fsm(); m3Rules(); m3Review(); m3Cases(); m3Qc();
  nav();
})();
