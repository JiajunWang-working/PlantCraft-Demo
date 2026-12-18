(function () {
  "use strict";
  const garden = document.getElementById("garden");
  const data = window.SITE_DATA;
  if (!garden || !data?.showcase?.plants?.length) return;

  const english = document.documentElement.lang.startsWith("en");
  const text = (zh, en) => english ? en : zh;
  const stages = english ? ["Seedling", "Elongation", "Branching", "Budding", "Flowering", "Mature"]
    : ["幼苗", "伸长", "分枝", "孕蕾", "开花", "成熟"];
  const specimens = data.showcase.plants;
  const variants = (items) => items.map(item => ({
    title: text(item.title, item.title_en), detail: text(item.sub, item.sub_en), image: item.image
  }));
  const rooms = [
    {
      title: text("五种同生", "Growth"),
      note: text("同一生长阶段，五种株形。各株独立取景，生长阶段不代表相同天数。", "Five species at a shared developmental stage. Framing varies; the stages are not calendar days."),
      link: "#species", label: text("物种图鉴", "Species collection"),
      items: specimens.map(plant => ({ title: text(plant.name, plant.name_en), detail: plant.latin, stages: plant.stages }))
    },
    {
      title: text("分枝图谱", "Branching"),
      note: text("同一条提示，六种粉苞菊。沿着主茎，比较侧花梗的着生位置和分枝方向。", "Six Chondrilla plants from one prompt. Compare where each branch starts and which way it grows."),
      link: "#m1", label: text("结构生成", "Plant structure"),
      items: data.module1.seeds.map(seed => ({
        title: text(`种子 ${seed.seed}`, `Seed ${seed.seed}`), image: seed.image, ids: seed.image_ids
      }))
    },
    {
      title: text("追光", "Light"),
      note: text("同一株粉苞菊，光从右侧、左侧和正上方照来。最后一株保留右侧光照，关闭向光性。", "Light comes from the right, left and above. The last plant receives light from the right with phototropism switched off."),
      link: "#m2-tropism", label: text("向光性", "Phototropism"), items: variants(data.module2.tropism)
    },
    {
      title: text("环境变奏", "Habitats"),
      note: text("同一株粉苞菊的四种模拟环境。比较叶片的下垂、茎的伸长和花梗末端的高度。", "One Chondrilla in four simulated environments. Compare leaf droop, stem elongation and the height of each flower stalk."),
      link: "#m2-env", label: text("环境参数", "Environment"), items: variants(data.module2.environment)
    }
  ];
  const element = (tag, className, content) => {
    const node = document.createElement(tag);
    node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  };
  const button = (label, action, className = "") => {
    const control = element("button", className, label);
    control.type = "button";
    control.addEventListener("click", action);
    return control;
  };
  const group = (className, label) => {
    const node = element("div", className);
    node.setAttribute("role", "group");
    node.setAttribute("aria-label", label);
    return node;
  };
  let room = rooms[0];
  let stage = stages.length - 1;
  let timer = null;
  let idMode = false;
  let focusIndex = 0;
  const nav = group("garden-nav", text("展区", "Exhibits"));
  const display = element("div", "garden-plates");
  const controls = group("garden-time", text("生长阶段", "Growth stage"));
  const foot = element("div", "garden-foot");
  const note = element("span", "garden-note");
  const more = element("a", "garden-more");
  foot.append(note, more);

  const dialog = element("dialog", "garden-detail");
  const large = element("img", "garden-large");
  const caption = element("strong", "garden-caption");
  caption.id = "garden-caption";
  caption.setAttribute("aria-live", "polite");
  dialog.setAttribute("aria-labelledby", caption.id);
  const arrows = group("garden-arrows", text("相邻标本", "Adjacent specimens"));
  const previous = button("←", () => showDetail(focusIndex - 1));
  const next = button("→", () => showDetail(focusIndex + 1));
  const close = button("×", () => dialog.close(), "garden-close");
  previous.setAttribute("aria-label", previous.title = text("上一株", "Previous specimen"));
  next.setAttribute("aria-label", next.title = text("下一株", "Next specimen"));
  close.setAttribute("aria-label", close.title = text("关闭", "Close"));
  arrows.append(previous, caption, next);
  dialog.append(close, large, arrows);
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") previous.click();
    if (event.key === "ArrowRight") next.click();
  });
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

  function showDetail(index) {
    pause();
    focusIndex = (index + room.items.length) % room.items.length;
    const image = display.children[focusIndex].querySelector("img");
    large.src = image.src;
    large.alt = image.alt;
    caption.textContent = image.alt;
    if (!dialog.open) dialog.showModal();
  }

  function pause() {
    clearInterval(timer);
    timer = null;
    play.textContent = text("▶ 播放", "▶ Play");
  }

  function updateImages() {
    room.items.forEach((item, index) => {
      const image = display.children[index].querySelector("img");
      const showIds = idMode && item.ids;
      image.src = item.stages ? item.stages[stage] : showIds || item.image;
      image.alt = item.title + (item.stages ? ` · ${stages[stage]}` : showIds ? " · ID" : "");
    });
    stageButtons.forEach((control, index) => control.setAttribute("aria-pressed", index === stage));
    ids.setAttribute("aria-pressed", idMode);
  }

  const play = button("", () => {
    if (timer !== null) return pause();
    if (stage === stages.length - 1) stage = 0;
    updateImages();
    play.textContent = text("Ⅱ 暂停", "Ⅱ Pause");
    timer = setInterval(() => {
      stage++;
      updateImages();
      if (stage === stages.length - 1) pause();
    }, 1250);
  }, "garden-play");
  const stageButtons = stages.map((label, index) => button(label, () => {
    pause();
    stage = index;
    updateImages();
  }));
  controls.append(play, ...stageButtons);
  const ids = button(text("器官 ID 着色", "Organ ID colours"), () => {
    idMode = !idMode;
    updateImages();
  }, "garden-ids");

  function showRoom(selected) {
    pause();
    room = selected;
    Array.from(nav.children).forEach((control, index) => control.setAttribute("aria-pressed", rooms[index] === room));
    display.replaceChildren();
    display.style.setProperty("--columns", room.items.length);
    room.items.forEach((item, index) => {
      const plate = button("", () => showDetail(index), "garden-plate");
      plate.setAttribute("aria-haspopup", "dialog");
      const image = element("img", "garden-image");
      plate.append(image, element("strong", "", item.title));
      if (item.detail) plate.append(element("span", "garden-detail-line", item.detail));
      display.append(plate);
    });
    controls.hidden = room !== rooms[0];
    ids.hidden = room !== rooms[1];
    note.textContent = room.note;
    more.href = room.link;
    more.textContent = `${room.label} ↘`;
    updateImages();
  }

  rooms.forEach((entry, index) => {
    const choice = button(entry.title, () => showRoom(entry));
    choice.prepend(element("span", "garden-number", `0${index + 1}`));
    nav.append(choice);
  });
  garden.append(nav, display, controls, ids, foot, dialog);
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
  showRoom(room);
})();
