# AI 工具省钱雷达

想试一款能在本地用的编程助手，或者找一个有免费额度的生图工具？在[工具库](https://funning0423.github.io/ai-tools-radar-prototype/#library)里按任务筛选，再用关键词缩小范围。点击工具卡片即可前往官网。

[对比模型成本](https://funning0423.github.io/ai-tools-radar-prototype/#compare) · [查看工作流示例](https://funning0423.github.io/ai-tools-radar-prototype/#playbooks) · [推荐工具或反馈变化](https://github.com/Funning0423/ai-tools-radar-prototype/issues)

工具资料和价格来自人工整理的静态快照。额度、计价单位和地区可用性可能变化，使用前请看表格中的官方链接。反馈时请附上来源和查看日期，勿提交私人信息。

## 在本机预览

项目只用 HTML、CSS 和 JavaScript。在仓库根目录启动本地服务器，让浏览器能加载 [工具数据](data/tools.json)。

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

访问 <http://127.0.0.1:4173/>，试试筛选「代码 Agent」并搜索 OpenClaw。按 Ctrl+C 停止服务器。合并到 main 的改动由 [GitHub Pages 工作流](.github/workflows/deploy-pages.yml)发布。

---

## ⚖️ 许可、不可商用与免责声明 · License, Non-Commercial Use & Disclaimer

- **非商用许可 · Non-Commercial License**：本仓库中由作者（`Funning0423`）编写的站点前端代码与原型设计采用 [Non-Commercial License](./LICENSE)，**仅限个人学习、研究与非商业使用**。未经作者书面授权，禁止用于商业网站运营、收费分发或商业二次包装。
- **第三方内容与商标声明 · Third-Party Notices**：站点中收录或提及的所有第三方 AI 工具名称、品牌、商标、简介及外部链接均归各自权利人所有，仅作信息整理与导航展示，不构成任何官方合作或商业背书。
- **免责声明 · Disclaimer**：本站原型按 **“现状（AS IS）”** 提供，不保证收录信息的时效性、完整性或第三方外部网站的安全性；访问或使用第三方服务产生的任何风险由使用者自行承担。
