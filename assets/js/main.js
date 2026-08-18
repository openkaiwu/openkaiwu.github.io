/* ============================================================
   渲染与交互逻辑 —— 读取 products.js 中的 PRODUCTS
   - 渲染精选产品与全部产品卡片
   - 分类筛选
   - 滚动显现动画 / 回到顶部 / 吸顶导航阴影 / 页脚年份
   一般无需修改本文件，维护数据请编辑 products.js
   ============================================================ */

(function () {
  "use strict";

  /* ---------- 工具函数 ---------- */

  // 状态徽章文案
  var STATUS_LABEL = {
    stable: "稳定",
    beta: "Beta",
    experimental: "实验"
  };

  // 转义特殊字符，避免数据破坏页面结构
  function escapeHtml(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // 生成一张产品卡片 HTML
  function buildCard(product, featured) {
    if (!product || !product.name) return "";

    var tags = (product.tags || [])
      .map(function (tag) {
        return '<span class="tag">' + escapeHtml(tag) + "</span>";
      })
      .join("");

    var links = [];
    if (product.repo) {
      links.push('<a href="' + escapeHtml(product.repo) + '" target="_blank" rel="noopener">源码</a>');
    }
    if (product.demo) {
      links.push('<a href="' + escapeHtml(product.demo) + '" target="_blank" rel="noopener">演示</a>');
    }

    var statusClass = ["stable", "beta"].indexOf(product.status) >= 0 ? product.status : "";
    var statusText = STATUS_LABEL[product.status] || "";

    return (
      '<article class="card reveal' + (featured ? " card--featured" : "") + '">' +
      '<div class="card__head">' +
      '<span class="card__icon" aria-hidden="true">' + escapeHtml(product.icon || "🧩") + "</span>" +
      '<span class="card__badges">' +
      (product.category ? '<span class="badge badge--category">' + escapeHtml(product.category) + "</span>" : "") +
      (statusText ? '<span class="badge badge--status ' + statusClass + '">' + escapeHtml(statusText) + "</span>" : "") +
      "</span>" +
      "</div>" +
      '<h3 class="card__name"><a href="' +
      (product.repo ? escapeHtml(product.repo) : "#") +
      '" target="_blank" rel="noopener">' +
      escapeHtml(product.name) +
      "</a></h3>" +
      '<p class="card__desc">' + escapeHtml(product.description || "") + "</p>" +
      (tags ? '<div class="card__tags">' + tags + "</div>" : "") +
      (links.length ? '<div class="card__links">' + links.join("") + "</div>" : "") +
      "</article>"
    );
  }

  /* ---------- 精选产品 ---------- */

  function renderFeatured() {
    var grid = document.getElementById("featured-grid");
    if (!grid) return;
    var featured = PRODUCTS.filter(function (p) {
      return p.featured;
    });
    if (featured.length > 0) {
      grid.innerHTML = featured.map(function (p) {
        return buildCard(p, true);
      }).join("");
    } else {
      grid.parentElement.style.display = "none";
    }
  }

  /* ---------- 筛选标签 ---------- */

  function renderFilterBar() {
    var bar = document.getElementById("filter-bar");
    if (!bar) return;

    var categories = [];
    PRODUCTS.forEach(function (p) {
      if (p.category && categories.indexOf(p.category) < 0) {
        categories.push(p.category);
      }
    });

    var html = '<button type="button" class="filter-bar__btn is-active" data-category="" aria-pressed="true">全部</button>';
    categories.forEach(function (c) {
      html +=
        '<button type="button" class="filter-bar__btn" data-category="' +
        escapeHtml(c) +
        '" aria-pressed="false">' +
        escapeHtml(c) +
        "</button>";
    });
    bar.innerHTML = html;

    bar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-bar__btn");
      if (!btn) return;
      setFilter(btn.getAttribute("data-category"), btn);
    });
  }

  var currentFilter = "";

  function setFilter(category, activeBtn) {
    currentFilter = category || "";

    var buttons = document.querySelectorAll(".filter-bar__btn");
    buttons.forEach(function (b) {
      var isActive = b === activeBtn;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    renderProducts(currentFilter);
  }

  /* ---------- 全部产品 ---------- */

  function renderProducts(category) {
    var grid = document.getElementById("product-grid");
    if (!grid) return;

    var list = PRODUCTS.filter(function (p) {
      return !category || p.category === category;
    });

    if (list.length > 0) {
      grid.innerHTML = list.map(function (p) {
        return buildCard(p, false);
      }).join("");
    } else {
      grid.innerHTML = '<p class="card__empty">该分类下暂无产品。</p>';
    }

    initReveal();
  }

  /* ---------- 滚动显现动画 ---------- */

  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initReveal() {
    if (reduceMotion) return; // 用户偏好减少动态效果：不处理动画
    var targets = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!targets.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- 回到顶部 & 吸顶导航阴影 ---------- */

  function initScrollEffects() {
    var header = document.getElementById("site-header");
    var backToTop = document.getElementById("back-to-top");

    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle("scrolled", y > 8);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 400);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      });
    }
  }

  /* ---------- 页脚年份 ---------- */

  function initYear() {
    var el = document.getElementById("footer-year");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---------- 启动 ---------- */

  if (!Array.isArray(PRODUCTS) || PRODUCTS.length === 0) {
    var grid = document.getElementById("product-grid");
    if (grid) {
      grid.innerHTML = '<p class="card__empty">还没有产品，请编辑 assets/js/products.js 添加产品。</p>';
    }
    return;
  }

  renderFeatured();
  renderFilterBar();
  renderProducts("");
  initScrollEffects();
  initYear();
})();
