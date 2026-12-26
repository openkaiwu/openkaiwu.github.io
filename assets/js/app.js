/* ==========================================================================
   开物 · 页面交互
   依赖 products.js 中的 PRODUCTS / PLATFORM_FILTERS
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

  function updateCounts(candidates) {
    PLATFORM_FILTERS.forEach(({key, label}, i) => {
      const n = key === "all" ? candidates.length : candidates.filter((p) => p.platforms.includes(key)).length;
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
    state.q = searchInput.value.trim().toLowerCase();
    searchClear.hidden = state.q.length === 0;
    showResults();
  };
  searchInput.addEventListener("input", onSearch);
  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    onSearch();
    searchInput.focus();
  });

  document.addEventListener("keydown", (e) => {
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

  const coverHTML = (p) => {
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
      <img src="${esc(p.cover)}" alt="${esc(p.name)} 界面截图" loading="lazy" decoding="async" />
    </div>`;
  };

  const cardHTML = (p, wide) => {
    const id = esc(p.id);
    return `<article class="card${wide ? " card--wide" : ""}" data-id="${id}">
      ${coverHTML(p)}
      <div class="card__body">
        <h3 class="card__name">
          <button class="card__open" type="button" data-open="${id}" aria-haspopup="dialog">
            <span class="card__icon"><svg width="20" height="20" aria-hidden="true"><use href="#ic-${id}"/></svg></span>
            <span class="card__title">${esc(p.name)}<small>${esc(p.cn)}</small></span>
          </button>
        </h3>
        <p class="card__desc">${esc(p.tagline)}</p>
        <div class="card__meta">
          <span class="platforms">${p.platforms.map(esc).join(" · ")}</span>
          ${p.status.tone !== "stable" ? `<span class="card__state">${esc(p.status.label)}</span>` : ""}
        </div>
        <svg class="card__go" width="19" height="19" aria-hidden="true"><use href="#ic-go"/></svg>
      </div>
    </article>`;
  };

  const match = (p) => {
    if (state.group !== "all" && state.group !== p.group) return false;
    if (!state.q) return true;
    const hay = [p.id, p.name, p.cn, p.tagline, p.category, p.group, p.summary, p.status.label, p.version,
      p.links?.repo ? "源码 GitHub 仓库" : "", p.links?.download ? "下载 APK" : "",
      p.platforms.includes("Android") ? "安卓" : "", p.platforms.includes("Web") ? "网页" : ""]
      .concat(p.stack, p.platforms, p.highlights)
      .join(" ")
      .toLowerCase() + " " + p.name.toLowerCase().replace(/\s/g, "");
    return state.q.split(/\s+/).every((w) => hay.includes(w));
  };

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
    const candidates = PRODUCTS.filter(match);
    updateCounts(candidates);
    const list = candidates.filter((p) => state.platform === "all" || p.platforms.includes(state.platform));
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
    if (card) openDetail(card.dataset.id, $$(".card", grid).map((el) => el.dataset.id));
  });


  function resetFilters() {
    state.q = "";
    state.group = purpose.value = "all";
    searchInput.value = "";
    searchClear.hidden = true;
    filterBy("all");
    searchInput.focus({ preventScroll: true });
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

  const ICON = {
    github:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 1.8a10.2 10.2 0 0 0-3.23 19.88c.51.09.7-.22.7-.44v-1.7c-2.84.62-3.44-1.2-3.44-1.2-.47-1.18-1.14-1.5-1.14-1.5-.93-.63.07-.62.07-.62 1.03.07 1.57 1.06 1.57 1.06.92 1.56 2.4 1.11 2.99.85.09-.66.36-1.11.65-1.37-2.27-.26-4.65-1.14-4.65-5.05 0-1.12.4-2.03 1.05-2.75-.11-.26-.46-1.3.1-2.71 0 0 .86-.28 2.81 1.05a9.7 9.7 0 0 1 5.12 0c1.95-1.33 2.8-1.05 2.8-1.05.56 1.41.21 2.45.1 2.71.65.72 1.05 1.63 1.05 2.75 0 3.92-2.38 4.79-4.66 5.04.37.32.7.94.7 1.9v2.81c0 .23.19.54.71.44A10.2 10.2 0 0 0 12 1.8Z"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M4 20h16"/></svg>',
    doc:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h4"/></svg>'
  };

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
    $("#detailCaption").textContent = shot.caption;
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
  function openDetail(id, ids = allIds, fromUrl = false) {
    if (!ids.includes(id)) return;
    detailIds = ids;
    lastFocus = document.activeElement;
    pushedDetail = false;
    if (!fromUrl) {
      try {
        history.pushState({ products: ids }, "", "#p-" + id);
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
    $("#detailTagline").textContent = p.tagline;
    $("#detailBadges").innerHTML =
      `<span class="status" data-tone="${esc(p.status.tone)}">${esc(p.status.label)}</span>` +
      `<span class="detail__ver">${esc(p.version)}</span>`;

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

    const actions = [];
    if (p.links?.download)
      actions.push(
        `<a class="btn btn--primary" href="${esc(p.links.download)}" target="_blank" rel="noopener">${ICON.download}下载 APK</a>`
      );
    if (p.links?.repo)
      actions.push(
        `<a class="btn ${p.links.download ? "btn--ghost" : "btn--primary"}" href="${esc(p.links.repo)}" target="_blank" rel="noopener">${ICON.github}源码仓库</a>`
      );
    if (p.links?.docs)
      actions.push(
        `<a class="btn btn--ghost" href="${esc(p.links.docs)}" target="_blank" rel="noopener">${ICON.doc}${p.id === "ootd" ? "构建说明" : "使用文档"}</a>`
      );
    $("#detailActions").innerHTML = actions.join("");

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
      openDetail(id, valid ? ids : allIds, true);
      pushedDetail = valid;
    }
  });

  /* ---------------- 启动 ---------------- */
  render();
  tick();

  // 支持直接分享某个产品：#p-netscope
  const deep = (location.hash || "").match(/^#p-([\w-]+)$/);
  if (deep) openDetail(deep[1], allIds, true);
})();
