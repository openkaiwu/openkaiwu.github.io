/* ============================================================
   渲染逻辑 —— 读取 projects.js 中的 PROJECTS，生成项目卡片
   一般无需修改本文件
   ============================================================ */

(function () {
  "use strict";

  // 页脚年份自动更新
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const grid = document.getElementById("project-grid");
  if (!grid) return;

  // 生成单个项目卡片的 HTML
  function buildCard(project) {
    if (!project || !project.name) return "";

    const tags = (project.tags || [])
      .map(function (tag) {
        return '<span class="tag">' + escapeHtml(tag) + "</span>";
      })
      .join("");

    const links = [];
    if (project.repo) {
      links.push('<a href="' + escapeHtml(project.repo) + '" target="_blank" rel="noopener">源码</a>');
    }
    if (project.demo) {
      links.push('<a href="' + escapeHtml(project.demo) + '" target="_blank" rel="noopener">演示</a>');
    }

    return (
      '<article class="card">' +
      '<h3 class="card__name"><a href="' +
      (project.repo ? escapeHtml(project.repo) : "#") +
      '" target="_blank" rel="noopener">' +
      escapeHtml(project.name) +
      "</a></h3>" +
      '<p class="card__desc">' +
      escapeHtml(project.description || "") +
      "</p>" +
      (tags ? '<div class="card__tags">' + tags + "</div>" : "") +
      (links.length
        ? '<div class="card__links">' + links.join("") + "</div>"
        : "") +
      "</article>"
    );
  }

  // 转义特殊字符，避免项目内容破坏页面结构
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  if (Array.isArray(PROJECTS) && PROJECTS.length > 0) {
    grid.innerHTML = PROJECTS.map(buildCard).join("");
  } else {
    grid.innerHTML =
      '<p class="card__empty">还没有项目，请编辑 assets/js/projects.js 添加项目。</p>';
  }
})();
