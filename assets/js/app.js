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

  const state = { platform: "all", q: "" };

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

  /* ---------------- 顶栏滚动状态 ---------------- */
  const head = $("#siteHead");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      head.dataset.scrolled = String(window.scrollY > 8);
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- 筛选标签 ---------------- */
  const chipsEl = $("#chips");
  const countOf = (key) =>
    key === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.platforms.includes(key)).length;

  chipsEl.innerHTML = PLATFORM_FILTERS.map(
    (f) => `<button class="chip" type="button" role="button" data-key="${esc(f.key)}" aria-pressed="${
      f.key === "all" ? "true" : "false"
    }">${esc(f.label)}<span class="chip__count">${countOf(f.key)}</span></button>`
  ).join("");

  chipsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    state.platform = btn.dataset.key;
    $$(".chip", chipsEl).forEach((c) => c.setAttribute("aria-pressed", String(c === btn)));
    render();
  });

  /* ---------------- 搜索 ---------------- */
  const searchInput = $("#searchInput");
  const searchClear = $("#searchClear");

  const onSearch = () => {
    state.q = searchInput.value.trim().toLowerCase();
    searchClear.hidden = state.q.length === 0;
    render();
  };
  searchInput.addEventListener("input", onSearch);
  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    onSearch();
    searchInput.focus();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
    if (typing || $("#detail").open) return;
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  });

  /* ---------------- 卡片渲染 ---------------- */
  const grid = $("#grid");
  const empty = $("#empty");

  const coverHTML = (p) => {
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
    return `<div class="card__cover" data-fit="${fit}">
      <img src="${esc(p.cover)}" alt="${esc(p.name)} 界面截图" loading="lazy" decoding="async" />
    </div>`;
  };

  const cardHTML = (p) => {
    const tags = p.stack.slice(0, 3).map((t) => `<li>${esc(t)}</li>`).join("");
    return `<article class="card${p.featured ? " card--wide" : ""}" data-id="${esc(p.id)}">
      ${coverHTML(p)}
      <div class="card__body">
        <div class="card__meta">
          <span class="status" data-tone="${esc(p.status.tone)}">${esc(p.status.label)}</span>
          <span class="card__cat">${esc(p.category)}</span>
        </div>
        <h3 class="card__name">
          <button class="card__open" type="button" data-open="${esc(p.id)}">${esc(p.name)}<small>${esc(p.cn)}</small></button>
        </h3>
        <p class="card__desc">${esc(p.tagline)}</p>
        <ul class="card__tags">${tags}</ul>
        <div class="card__foot">
          <span class="card__more">查看详情
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M12.5 6l6 6-6 6"/></svg>
          </span>
          <span class="card__ver">${esc(p.version)}</span>
        </div>
      </div>
    </article>`;
  };

  const match = (p) => {
    if (state.platform !== "all" && !p.platforms.includes(state.platform)) return false;
    if (!state.q) return true;
    const hay = [p.name, p.cn, p.tagline, p.category, p.summary, p.status.label, p.version]
      .concat(p.stack, p.platforms, p.highlights)
      .join(" ")
      .toLowerCase();
    return state.q.split(/\s+/).every((w) => hay.includes(w));
  };

  function render() {
    const list = PRODUCTS.filter(match);
    grid.innerHTML = list.map(cardHTML).join("");
    empty.hidden = list.length > 0;
    grid.hidden = list.length === 0;
  }

  grid.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open]");
    if (trigger) {
      openDetail(trigger.dataset.open);
      return;
    }
    const card = e.target.closest(".card");
    if (card) openDetail(card.dataset.id);
  });

  $("#resetBtn").addEventListener("click", () => {
    state.platform = "all";
    state.q = "";
    searchInput.value = "";
    searchClear.hidden = true;
    $$(".chip", chipsEl).forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.key === "all")));
    render();
  });

  /* ---------------- 页脚产品链接 ---------------- */
  $("#footProducts").innerHTML = PRODUCTS.map(
    (p) => `<li><a href="#products" data-open="${esc(p.id)}">${esc(p.name)}</a></li>`
  ).join("");

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-open]");
    if (!link) return;
    e.preventDefault();
    openDetail(link.dataset.open);
  });

  /* ---------------- 详情弹层 ---------------- */
  const detail = $("#detail");
  const dScroll = $("#detailScroll");
  const dImg = $("#detailImg");
  const dFrame = $(".detail__frame");
  let lastFocus = null;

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
    dImg.src = shot.src;
    dImg.alt = `${p.name}：${shot.caption}`;
    $("#detailCaption").textContent = shot.caption;
    $$(".detail__thumb", $("#detailThumbs")).forEach((b, i) =>
      b.setAttribute("aria-pressed", String(i === index))
    );
  }

  function openDetail(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    lastFocus = document.activeElement;
    $("#detailCat").textContent = `${p.category} · ${p.platforms.join(" / ")}`;
    $("#detailTitle").textContent = `${p.name} · ${p.cn}`;
    $("#detailTagline").textContent = p.tagline;
    $("#detailBadges").innerHTML =
      `<span class="status" data-tone="${esc(p.status.tone)}">${esc(p.status.label)}</span>` +
      `<span class="detail__ver">${esc(p.version)}</span>`;

    // 截图区
    const gallery = $("#detailGallery");
    if (p.shots.length) {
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
    if (p.links.repo)
      actions.push(
        `<a class="btn btn--primary" href="${esc(p.links.repo)}" target="_blank" rel="noopener">${ICON.github}源码仓库</a>`
      );
    if (p.links.download)
      actions.push(
        `<a class="btn btn--ghost" href="${esc(p.links.download)}" target="_blank" rel="noopener">${ICON.download}下载 ${esc(
          p.version
        )}</a>`
      );
    if (p.links.docs)
      actions.push(
        `<a class="btn btn--ghost" href="${esc(p.links.docs)}" target="_blank" rel="noopener">${ICON.doc}使用文档</a>`
      );
    $("#detailActions").innerHTML = actions.join("");

    dScroll.scrollTop = 0;
    detail.showModal();
    document.documentElement.classList.add("no-scroll");
    setHash(`p-${p.id}`);
    detail.focus({ preventScroll: true });
  }

  function setHash(hash) {
    try {
      history.replaceState(null, "", hash ? `#${hash}` : location.pathname + location.search);
    } catch (e) {}
  }

  function closeDetail() {
    if (!detail.open) return;
    detail.close();
  }

  $("#detailClose").addEventListener("click", closeDetail);

  detail.addEventListener("click", (e) => {
    const r = detail.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) closeDetail();
  });

  detail.addEventListener("close", () => {
    document.documentElement.classList.remove("no-scroll");
    if (location.hash.startsWith("#p-")) setHash("");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  });

  /* ---------------- 启动 ---------------- */
  render();

  // 支持直接分享某个产品：#p-netscope
  const deep = (location.hash || "").match(/^#p-([\w-]+)$/);
  if (deep) openDetail(deep[1]);
})();
