const tagLabels = {
  code: "代码 Agent",
  local: "本地工作流",
  free: "有免费额度",
  image: "生图/设计",
  china: "国内友好",
};

let toolData = [];
let activeFilter = "all";
let activeQuery = "";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getFilteredTools() {
  return toolData.filter((tool) => {
    const matchesFilter = activeFilter === "all" || tool.tags.includes(activeFilter);
    const haystack = `${tool.name} ${tool.category} ${tool.summary} ${tool.bestFor} ${tool.free}`.toLowerCase();
    const matchesQuery = !activeQuery || haystack.includes(activeQuery);
    return matchesFilter && matchesQuery;
  });
}

function renderToolLibrary() {
  const target = document.getElementById("tool-library");
  if (!target) return;

  const tools = getFilteredTools();

  target.innerHTML = tools
    .map(
      (tool) => `
        <a class="library-card tool-${escapeHtml(tool.id)}" href="${escapeHtml(tool.officialUrl || tool.url)}" target="_blank" rel="noreferrer">
          <span class="library-icon-wrap tool-icon-${escapeHtml(tool.id)}">
            <img class="library-icon" src="${escapeHtml(tool.icon || "./assets/openclaw.svg")}" alt="" />
          </span>
          <span class="library-category">${escapeHtml(tool.category)}</span>
          <h3>${escapeHtml(tool.name)}</h3>
          <p>${escapeHtml(tool.summary)}</p>
          <div class="library-tags">
            ${tool.tags.map((tag) => `<span>${escapeHtml(tagLabels[tag] || tag)}</span>`).join("")}
          </div>
          <strong>${escapeHtml(tool.free)}</strong>
        </a>
      `,
    )
    .join("") || `<p class="empty-state">没有匹配的工具。换个筛选条件试试。</p>`;
}

function setupFilters() {
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((item) => {
        item.classList.toggle("active", item === button);
      });
      activeFilter = button.dataset.filter;
      renderToolLibrary();
    });
  });

  const search = document.getElementById("tool-search");
  if (search) {
    search.addEventListener("input", () => {
      activeQuery = search.value.trim().toLowerCase();
      renderToolLibrary();
    });
  }
}

function setupCopyButtons() {
  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = document.getElementById(button.dataset.copyTarget);
      const text = target ? target.innerText : "";
      await navigator.clipboard.writeText(text);
      const original = button.textContent;
      button.textContent = "已复制";
      window.setTimeout(() => {
        button.textContent = original;
      }, 1400);
    });
  });
}

function setupWorkflowAnimations() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".workflow-item").forEach((item) => {
    const summary = item.querySelector("summary");
    const panel = item.querySelector(".workflow-panel");
    if (!summary || !panel) return;

    summary.addEventListener("click", (event) => {
      event.preventDefault();
      if (item.dataset.animating === "true") return;

      if (reduceMotion) {
        item.open = !item.open;
        return;
      }

      const isOpening = !item.open;
      const startHeight = item.offsetHeight;
      item.dataset.animating = "true";
      item.classList.add("is-animating");
      item.classList.toggle("is-collapsing", !isOpening);
      item.style.height = `${startHeight}px`;

      if (isOpening) {
        item.open = true;
        const endHeight = item.scrollHeight;
        item.getBoundingClientRect();

        window.requestAnimationFrame(() => {
          item.style.height = `${endHeight}px`;
        });
      } else {
        const endHeight = summary.offsetHeight;
        item.getBoundingClientRect();

        window.requestAnimationFrame(() => {
          item.style.height = `${endHeight}px`;
        });
      }

      let didFinish = false;
      let fallbackTimer = 0;

      const finish = (transitionEvent) => {
        if (transitionEvent.propertyName !== "height") return;
        if (didFinish) return;
        didFinish = true;
        window.clearTimeout(fallbackTimer);
        const cleanup = () => {
          if (!isOpening) item.open = false;
          item.style.height = "";
          item.classList.remove("is-animating", "is-collapsing");
          delete item.dataset.animating;
        };

        if (isOpening) {
          cleanup();
        } else {
          window.requestAnimationFrame(cleanup);
        }
        item.removeEventListener("transitionend", finish);
      };

      item.addEventListener("transitionend", finish);
      fallbackTimer = window.setTimeout(() => {
        finish({ propertyName: "height" });
      }, 340);
    });
  });
}

function setupStoreNav() {
  const nav = document.querySelector(".store-nav");
  const links = [...document.querySelectorAll(".store-nav nav a[href^='#']")];
  if (!nav) return;

  let isTicking = false;
  const syncScrolledState = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
    isTicking = false;
  };

  syncScrolledState();
  window.addEventListener(
    "scroll",
    () => {
      if (isTicking) return;
      isTicking = true;
      window.requestAnimationFrame(syncScrolledState);
    },
    { passive: true },
  );

  if (!("IntersectionObserver" in window) || links.length === 0) return;

  const linkById = new Map(
    links
      .map((link) => [link.getAttribute("href").slice(1), link])
      .filter(([id]) => Boolean(id)),
  );

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;

      links.forEach((link) => link.classList.remove("active"));
      linkById.get(visible.target.id)?.classList.add("active");
    },
    {
      rootMargin: "-18% 0px -68% 0px",
      threshold: [0.12, 0.28, 0.5],
    },
  );

  linkById.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

async function loadTools() {
  try {
    const response = await fetch("./data/tools.json");
    toolData = await response.json();
    renderToolLibrary();
  } catch (error) {
    console.error("Failed to load tool data", error);
  }
}

setupFilters();
setupCopyButtons();
setupWorkflowAnimations();
setupStoreNav();
loadTools();
