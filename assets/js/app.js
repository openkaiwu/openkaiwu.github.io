/* ==========================================================================
   开物 · 页面交互
   依赖 products.js 与 catalog.js
   ========================================================================== */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const state = { platform: "all", group: "all", q: "" };
  $$("[data-product-count]").forEach((el) => el.textContent = PRODUCTS.length);

  /* ---------------- 主题 ---------------- */
  const themeBtn = $("#themeBtn");
  const syncThemeBtn = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    themeBtn.setAttribute("aria-pressed", String(dark));
    const label = dark ? "切换到浅色模式" : "切换到深色模式";
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
  };
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("okw-theme", next); } catch (e) {}
    syncThemeBtn();
  });
  syncThemeBtn();

  /* ---------------- 顶栏滚动状态 / 进度条 / 回到顶部 ---------------- */
  const head = $("#siteHead");
  const progress = $("#scrollProgress");
  const toTop = $("#toTop");
  const spyLinks = $$(".head-nav a[data-spy]");
  const sections = spyLinks.map((link) => document.getElementById(link.dataset.spy));
  let activeSection = null;
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // 根据粘性导航下方的实际位置高亮，短屏和宽屏使用相同的判定。
      const line = head.offsetHeight + Math.min(115, innerHeight * .16);
      const current = y >= max - 2 ? sections.at(-1) :
        sections.filter((section) => section.getBoundingClientRect().top <= line).at(-1);
      if (current !== activeSection) {
        activeSection = current;
        spyLinks.forEach((link, i) => {
          if (sections[i] === current) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
      head.dataset.scrolled = String(y > 8);
      if (progress && max > 0) progress.style.transform = `scaleX(${Math.min(1, y / max)})`;
      toTop.hidden = y < $("#products").offsetTop + 360;
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  if ("ResizeObserver" in window) new ResizeObserver(onScroll).observe(document.body);
  onScroll();

  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    setHash("top");
  });

  /* ---------------- 移动端菜单 ---------------- */
  const menuBtn = $("#menuBtn");
  function setMenu(open) {
    head.dataset.navOpen = String(open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
  }
  menuBtn.addEventListener("click", () => setMenu(head.dataset.navOpen !== "true"));
  document.addEventListener("click", (e) => {
    if (head.dataset.navOpen === "true" && !menuBtn.contains(e.target)) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && head.dataset.navOpen === "true") {
      setMenu(false);
      menuBtn.focus();
    }
  });
  head.addEventListener("focusout", (e) => {
    if (e.relatedTarget && !head.contains(e.relatedTarget)) setMenu(false);
  });


  /* ---------------- 筛选标签 ---------------- */
  const chipsEl = $("#chips");
  const select = $("#platform");
  const purpose = $("#purpose");
  for (const group of new Set(PRODUCTS.map((p) => p.group).filter(Boolean))) {
    purpose.add(new Option(group, group));
  }
  purpose.addEventListener("change", () => {
    state.group = purpose.value;
    showResults();
  });
  chipsEl.innerHTML = PLATFORM_FILTERS.map(({key, label}) =>
    `<button class="chip" type="button" data-key="${esc(key)}" aria-pressed="${key === "all"}">${esc(label)}<span class="chip__count"></span></button>`
  ).join("");
  const chips = $$(".chip", chipsEl);
  PLATFORM_FILTERS.forEach(({key, label}) => select.add(new Option(label, key)));

  function updateCounts(candidates, supported) {
    PLATFORM_FILTERS.forEach(({key, label}, i) => {
      const n = key === "all" ? candidates.length : candidates.filter((p) => supported(p, key)).length;
      $(".chip__count", chips[i]).textContent = n;
      select.options[i].text = `${key === "all" ? "全部平台" : label} · ${n}`;
    });
    purpose.classList.toggle("is-active", state.group !== "all");
    select.classList.toggle("is-active", state.platform !== "all");
  }


  function filterBy(platform) {
    state.platform = platform;
    select.value = platform;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.key === platform)));
    showResults();
  }
  chipsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (btn) filterBy(btn.dataset.key);
  });
  select.addEventListener("change", () => filterBy(select.value));

  /* ---------------- 搜索 ---------------- */
  const searchInput = $("#searchInput");
  const searchClear = $("#searchClear");

  const onSearch = () => {
    state.q = searchInput.value.trim();
    searchClear.hidden = state.q.length === 0;
    showResults();
  };
  searchInput.addEventListener("input", e => { if (!e.isComposing) onSearch(); });
  searchInput.addEventListener("compositionend", onSearch);
  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    onSearch();
    searchInput.focus();
  });

  document.addEventListener("keydown", (e) => {
    if (e.isComposing) return;
    if (e.key === "Enter" && e.target === searchInput && matchMedia("(pointer: coarse)").matches) {
      e.preventDefault();
      searchInput.blur();
      return;
    }
    if (e.key === "Escape" && e.target === searchInput && state.q) {
      e.preventDefault();
      searchClear.click();
      return;
    }
    if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
    if (typing || $("#detail").open) return;
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  });

  /* ---------------- 卡片渲染 ---------------- */
  const grid = $("#grid");
  const empty = $("#empty");
  const switcher = $(".view-switch");

  function showView(view) {
    grid.dataset.view = view;
    $$("button", switcher).forEach((btn) =>
      btn.setAttribute("aria-pressed", String(btn.dataset.view === view))
    );
  }
  switcher.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    showView(button.dataset.view);
    try { localStorage.setItem("okw-view", button.dataset.view); } catch {}
  });
  let initialView = "grid";
  try { if (localStorage.getItem("okw-view") === "list") initialView = "list"; } catch {}
  showView(initialView);
  switcher.hidden = false;
  $(".toolbar").hidden = false;
  $(".search").hidden = false;

  const cities = [
    ["洛杉矶", "America/Los_Angeles"],
    ["北京", "Asia/Shanghai"]
  ].map(([name, timeZone]) => ({
    name,
    time: new Intl.DateTimeFormat("zh-CN", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }),
    date: new Intl.DateTimeFormat("zh-CN", { timeZone, month: "long", day: "numeric", weekday: "short" })
  }));

  function refreshClocks() {
    const now = new Date();
    $$(".city-clock", grid).forEach((el, i) => {
      const time = cities[i].time.format(now);
      const hour = Number(time.slice(0, 2));
      el.dataset.night = String(hour < 6 || hour >= 18);
      $("time", el).textContent = time;
      $("small", el).textContent = cities[i].date.format(now);
    });
  }
  function tick() {
    refreshClocks();
    setTimeout(tick, 60000 - Date.now() % 60000);
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshClocks();
  });

  const coverHTML = (p, terminal) => {
    if (p.coverFit === "clocks") {
      return `<div class="card__cover" data-fit="clocks">${cities.map(({name}) =>
        `<div class="city-clock"><span>${esc(name)}</span><time></time><small></small></div>`
      ).join("")}</div>`;
    }
    if (p.coverFit === "terminal") {
      const lines = (p.coverTerminal || [])
        .map(([prompt, cmd]) => `<b>${esc(prompt)}</b> ${esc(cmd)}`)
        .join("\n");
      return `<div class="card__cover" data-fit="terminal">
        <div class="term">
          <div class="term__bar"><i></i><i></i><i></i><em>${esc(p.id)}</em></div>
          <pre class="term__body">${lines}</pre>
        </div>
      </div>`;
    }
    const fit = p.coverFit === "phone" ? "phone" : "desktop";
    const companion = fit === "phone" && p.shots[1] ?
      `<img class="phone-alt" src="${esc(p.shots[1].src)}" alt="" loading="lazy" decoding="async" />` : "";
    return `<div class="card__cover" data-fit="${fit}">
      ${companion}
      ${terminal ? '<span class="cover-note">桌面版示例</span>' : ""}
      <img src="${esc(p.cover)}" alt="${esc(p.name)} 界面截图" loading="lazy" decoding="async" />
    </div>`;
  };

  const cardHTML = (p, wide) => {
    const id = esc(p.id);
    const info = Catalog.support(p, activeContext.platform, activeContext.features);
    return `<article class="card${wide ? " card--wide" : ""}" data-id="${id}">
      ${coverHTML(p, info.terminal)}
      <div class="card__body">
        <h3 class="card__name">
          <button class="card__open" type="button" data-open="${id}" aria-haspopup="dialog" aria-describedby="desc-${id} meta-${id}">
            <span class="card__icon"><svg width="20" height="20" aria-hidden="true"><use href="#ic-${id}"/></svg></span>
            <span class="card__title">${esc(p.name)}<small>${esc(p.cn)}</small></span>
          </button>
        </h3>
        <p class="card__desc" id="desc-${id}">${esc(info.tagline)}</p>
        <div class="card__meta" id="meta-${id}">
          <span class="platforms${info.selected ? " platforms--selected" : ""}">${esc(info.label)}</span>
          ${info.status.tone !== "stable" && !info.statusInLabel ? `<span class="card__state">${esc(info.status.label)}</span>` : ""}
        </div>
        <svg class="card__go" width="19" height="19" aria-hidden="true"><use href="#ic-go"/></svg>
      </div>
    </article>`;
  };

  // 平台和用途是显式条件，输入中的平台只用于本次搜索，不改动筛选控件。
  let activeContext = {};
  const examples = $("#taskExamples");
  function changeSearch(change) {
    if ("q" in change) searchInput.value = change.q;
    if ("group" in change) state.group = purpose.value = change.group;
    state.q = searchInput.value.trim();
    searchClear.hidden = !state.q;
    filterBy(change.platform || state.platform);
    // 触屏点击示例后不自动唤起软键盘，避免遮住搜索结果。
    const focus = matchMedia("(pointer: coarse)").matches ? $("#catalogTitle") : searchInput;
    focus.focus({preventScroll: true});
  }

  examples.addEventListener("click", e => {
    const button = e.target.closest("button");
    if (button) changeSearch({q: button.textContent});
  });
  $("#editQuery").addEventListener("click", () => {
    searchInput.focus();
    searchInput.select();
  });

  function showRecovery(result) {
    const tip = Catalog.recovery(state, result);
    $("#emptyTitle").textContent = tip.title;
    $("#emptyText").textContent = tip.text;
    $("#editQuery").hidden = !state.q;
    $("#emptyChoices").replaceChildren(...tip.options.map(({label, change}, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn btn--sm " + (tip.examples || i ? "btn--ghost" : "btn--primary");
      button.textContent = label;
      button.addEventListener("click", () => changeSearch(change));
      return button;
    }));
  }

  function showResults() {
    const catalog = $("#products");
    const top = catalog.getBoundingClientRect().top;
    render();
    // 在吸顶栏切换筛选时，短列表会使旧的滚动位置落到目录下方。
    if (top < head.offsetHeight - 2 || top > innerHeight * .45) {
      catalog.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }

  function render() {
    const result = Catalog.search(state.q);
    const candidates = Catalog.select(result, {...state, platform: "all"});
    updateCounts(candidates, result.supported);
    const list = Catalog.select(result, state);
    const platform = result.platforms.includes("CLI") ? "CLI" : state.platform !== "all" ? state.platform :
      result.platforms.length === 1 ? result.platforms[0] : "all";
    activeContext = {platform, features: result.features};
    examples.hidden = Boolean(state.q) || state.platform !== "all" || state.group !== "all";
    if (!list.length) showRecovery(result);
    const count = list.length;
    $("#resultCount").textContent = count;
    const filters = [state.platform, state.group].filter(key => key !== "all");
    if (state.q) filters.push(`“${searchInput.value.trim()}”`);
    $("#filterSummary").hidden = !count || filters.length === 0;
    $("#filterText").textContent = `${filters.join(" · ")}　${count} 款工具`;
    // 不足三列时，末尾两张或四张改为两列布局。
    const pairs = count % 3 === 2 ? 2 : count % 3 === 1 && count > 1 ? 4 : 0;
    grid.innerHTML = list.map((p, i) => cardHTML(p, i >= count - pairs)).join("");
    refreshClocks();
    empty.hidden = list.length > 0;
    grid.hidden = list.length === 0;
    onScroll();
  }

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openDetail(card.dataset.id, $$(".card", grid).map((el) => el.dataset.id), false, activeContext);
  });


  function resetFilters() {
    changeSearch({q: "", group: "all", platform: "all"});
  }
  $("#resetBtn").addEventListener("click", resetFilters);
  $("#clearFilters").addEventListener("click", resetFilters);

  /* ---------------- 页脚产品链接 ---------------- */
  $("#footProducts").innerHTML = PRODUCTS.map(
    (p) => `<li><a href="#p-${esc(p.id)}" data-open="${esc(p.id)}">${esc(p.name)}</a></li>`
  ).join("");

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-open]");
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openDetail(link.dataset.open);
  });

  /* ---------------- 详情弹层 ---------------- */
  const detail = $("#detail");
  const dScroll = $("#detailScroll");
  const dImg = $("#detailImg");
  const dFrame = $(".detail__frame");
  const galPrev = $("#galPrev");
  const galNext = $("#galNext");
  let lastFocus = null;
  const allIds = PRODUCTS.map((p) => p.id);
  let detailIds = allIds;
  let detailContext = {};
  let pushedDetail = false;
  const previous = $("#prevProduct");
  const next = $("#nextProduct");
  const viewer = $("#viewer");
  const fullShot = $("#fullShot");
  $("#zoomShot").addEventListener("click", () => {
    fullShot.src = dImg.src;
    fullShot.alt = dImg.alt;
    viewer.showModal();
  });
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer || event.target === fullShot) viewer.close();
  });
  let curShot = null; // { p, index }

  function setShot(index, p) {
    const shot = p.shots[index];
    if (!shot) return;
    curShot = { p, index };
    dImg.src = shot.src;
    dImg.alt = `${p.name}：${shot.caption}`;
    if (viewer.open) {
      fullShot.src = dImg.src;
      fullShot.alt = dImg.alt;
    }
    $("#detailCaption").textContent = (detail.dataset.terminal === "true" ? "桌面版示例 · " : "") + shot.caption;
    $$(".detail__thumb", $("#detailThumbs")).forEach((b, i) =>
      b.setAttribute("aria-pressed", String(i === index))
    );
    $("#shotPosition").textContent = `${index + 1} / ${p.shots.length}`;
    const multi = p.shots.length > 1;
    $("#fullPrev").hidden = $("#fullNext").hidden = !multi;
    galPrev.hidden = !multi;
    galNext.hidden = !multi;
  }

  const stepShot = (dir) => {
    if (!curShot) return;
    const p = curShot.p;
    const n = p.shots.length;
    if (n < 2) return;
    setShot((curShot.index + dir + n) % n, p);
  };
  galPrev.addEventListener("click", () => stepShot(-1));
  galNext.addEventListener("click", () => stepShot(1));
  $("#fullPrev").addEventListener("click", () => stepShot(-1));
  $("#fullNext").addEventListener("click", () => stepShot(1));

  document.addEventListener("keydown", (e) => {
    if (!detail.open) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
    e.preventDefault();
    stepShot(e.key === "ArrowRight" ? 1 : -1);
  });

  // 详情只占一个历史记录。切换产品时保留当前筛选顺序和原来的滚动位置。
  function openDetail(id, ids = allIds, fromUrl = false, context = {}) {
    if (!ids.includes(id)) return;
    detailIds = ids;
    detailContext = {
      platform: PLATFORM_FILTERS.some(item => item.key === context.platform) ? context.platform : "all",
      features: context.features || {}
    };
    lastFocus = document.activeElement;
    pushedDetail = false;
    if (!fromUrl) {
      try {
        history.pushState({ products: ids, context: detailContext }, "", "#p-" + id);
        pushedDetail = true;
      } catch { setHash("p-" + id); }
    }
    showProduct(id);
    detail.showModal();
    document.documentElement.classList.add("no-scroll");
    detail.focus({ preventScroll: true });
  }

  function adjacent(dir) {
    const i = detailIds.indexOf(detail.dataset.id);
    return detailIds[(i + dir + detailIds.length) % detailIds.length];
  }
  function stepProduct(dir) {
    const id = adjacent(dir);
    showProduct(id);
    setHash("p-" + id);
  }
  previous.addEventListener("click", () => stepProduct(-1));
  next.addEventListener("click", () => stepProduct(1));

  function showProduct(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    detail.dataset.id = id;
    $("#detailSwitch").hidden = detailIds.length < 2;
    $("#detailPosition").textContent = `${detailIds.indexOf(id) + 1} / ${detailIds.length}`;
    previous.title = PRODUCTS.find((x) => x.id === adjacent(-1)).name;
    next.title = PRODUCTS.find((x) => x.id === adjacent(1)).name;
    dScroll.classList.toggle("has-gallery", p.shots.length > 0);
    curShot = null;
    $("#detailIcon").setAttribute("href", "#ic-" + id);
    $("#detailCat").textContent = `${p.category} · ${p.platforms.join(" / ")}`;
    $("#detailTitle").innerHTML = `<span>${esc(p.name)}</span> <small>${esc(p.cn)}</small>`;
    const info = Catalog.support(p, detailContext.platform, detailContext.features);
    detail.dataset.terminal = String(info.terminal);
    $("#detailTagline").textContent = info.tagline;
    $("#detailBadges").innerHTML =
      `<span class="status" data-tone="${esc(info.status.tone)}">${esc(info.status.label)}</span>` +
      `<span class="detail__ver">${esc(info.version)}</span>`;
    $("#detailCompat").hidden = !info.summary;
    $("#compatTitle").textContent = info.title;
    $("#compatText").textContent = info.summary;

    // 截图区
    const gallery = $("#detailGallery");
    if (p.shots.length) {
      dFrame.classList.remove("is-tall");
      gallery.hidden = false;
      const thumbs = $("#detailThumbs");
      thumbs.innerHTML = p.shots
        .map(
          (s, i) =>
            `<button class="detail__thumb" type="button" aria-pressed="${i === 0}" aria-label="查看截图 ${i +
              1}：${esc(s.caption)}"><img src="${esc(s.src)}" alt="" loading="lazy" /></button>`
        )
        .join("");
      thumbs.onclick = (e) => {
        const btn = e.target.closest(".detail__thumb");
        if (btn) setShot(Array.from(thumbs.children).indexOf(btn), p);
      };
      dImg.onload = () => {
        dFrame.classList.toggle("is-tall", dImg.naturalHeight / dImg.naturalWidth > 1.4);
      };
      setShot(0, p);
    } else {
      gallery.hidden = true;
    }

    $("#detailSummary").textContent = p.summary;

    $("#detailList").innerHTML = p.highlights
      .map((h) => {
        const i = h.indexOf("：");
        return i > -1
          ? `<li><b>${esc(h.slice(0, i))}</b>：${esc(h.slice(i + 1))}</li>`
          : `<li>${esc(h)}</li>`;
      })
      .join("");

    $("#detailStack").innerHTML = p.stack.map((t) => `<li>${esc(t)}</li>`).join("");
    $("#detailPlatforms").innerHTML = p.platforms.map((t) => `<li>${esc(t)}</li>`).join("");
    $("#detailLimits").textContent = p.limits;

    dScroll.scrollTop = 0;
  }

  function setHash(hash) {
    try {
      history.replaceState(history.state, "", hash ? `#${hash}` : location.pathname + location.search);
    } catch (e) {}
  }

  function closeDetail() {
    if (!detail.open) return;
    detail.close();
  }

  $("#detailClose").addEventListener("click", closeDetail);

  detail.addEventListener("click", (e) => {
    // 点击 ::backdrop 时事件 target 是 dialog 本身；键盘/程序化触发按钮的
    // click 事件 clientX/Y 为 0，用坐标判断会误关，故用 target 判断更可靠。
    if (e.target === detail) closeDetail();
  });

  detail.addEventListener("close", () => {
    // 快速后退再前进时，上一次的异步 close 事件可能晚于新详情的打开。
    if (detail.open) return;
    document.documentElement.classList.remove("no-scroll");
    if (location.hash.startsWith("#p-")) {
      if (pushedDetail) history.back();
      else {
        setHash("products");
        $("#products").scrollIntoView({ behavior: "instant" });
      }
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    pushedDetail = false;
  });

  window.addEventListener("popstate", (e) => {
    const id = location.hash.slice(3);
    if (viewer.open) viewer.close();
    if (!location.hash.startsWith("#p-") || !allIds.includes(id)) {
      closeDetail();
      return;
    }
    if (detail.open) showProduct(id);
    else {
      const ids = e.state?.products;
      const valid = Array.isArray(ids) && ids.includes(id) && ids.every((item) => allIds.includes(item));
      openDetail(id, valid ? ids : allIds, true, valid ? e.state.context : {});
      pushedDetail = valid;
    }
  });

  /* ---------------- 启动 ---------------- */
  render();
  tick();

  // 旧版页面的书签仍落在产品目录，避免跳回首屏。
  if (location.hash === "#community") {
    setHash("products");
    $("#products").scrollIntoView({block: "start", behavior: "instant"});
  }

  // 支持直接分享某个产品：#p-netscope
  const deep = (location.hash || "").match(/^#p-([\w-]+)$/);
  if (deep) openDetail(deep[1], allIds, true);
})();
