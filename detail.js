const labels = {
  code: "代码 Agent",
  local: "本地工作流",
  free: "有免费额度",
  image: "生图/设计",
  china: "国内友好",
};

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function renderDetail() {
  const root = document.getElementById("detail-root");
  const id = new URLSearchParams(window.location.search).get("id");
  const response = await fetch("./data/tools.json");
  const tools = await response.json();
  const tool = tools.find((item) => item.id === id) || tools[0];
  const related = tools.filter((item) => item.id !== tool.id && item.tags.some((tag) => tool.tags.includes(tag))).slice(0, 3);

  document.title = `${tool.name} - AI 工具省钱雷达`;

  root.innerHTML = `
    <div class="detail-hero">
      <img src="${esc(tool.icon || "./assets/openclaw.svg")}" alt="" />
      <div>
        <span>${esc(tool.category)}</span>
        <h1>${esc(tool.name)}</h1>
        <p>${esc(tool.summary)}</p>
        <div class="detail-actions">
          <a href="${esc(tool.officialUrl || tool.url)}" target="_blank" rel="noreferrer">访问官网</a>
          <a href="./index.html#compare">查看模型成本雷达</a>
        </div>
      </div>
    </div>

    <div class="detail-panels">
      <article>
        <h2>适合谁</h2>
        <p>${esc(tool.bestFor)}</p>
      </article>
      <article>
        <h2>免费/价格</h2>
        <p>${esc(tool.free)}</p>
      </article>
      <article>
        <h2>标签</h2>
        <div class="library-tags">${tool.tags.map((tag) => `<span>${esc(labels[tag] || tag)}</span>`).join("")}</div>
      </article>
    </div>

    <section class="source-card">
      <h2>可信度与商业披露</h2>
      <dl>
        <div><dt>官方来源</dt><dd>${esc(tool.source)}</dd></div>
        <div><dt>更新时间</dt><dd>${esc(tool.updated)}</dd></div>
        <div><dt>亲测状态</dt><dd>${esc(tool.tested)}</dd></div>
        <div><dt>商业关系</dt><dd>${esc(tool.commercial)}</dd></div>
      </dl>
    </section>

    <section class="related-card">
      <h2>相关工具</h2>
      <div class="related-grid">
        ${related
          .map(
            (item) => `
              <a href="${esc(item.officialUrl || item.url)}" target="_blank" rel="noreferrer">
                <img src="${esc(item.icon || "./assets/openclaw.svg")}" alt="" />
                <strong>${esc(item.name)}</strong>
                <span>${esc(item.category)}</span>
              </a>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

renderDetail().catch((error) => {
  document.getElementById("detail-root").innerHTML = "<p>工具详情加载失败。</p>";
  console.error(error);
});
