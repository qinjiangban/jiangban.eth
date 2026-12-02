import { siteProfile, profileUpdatedAt } from "@/lib/site-profile";

export const dynamic = "force-static";

/** 站内页面地址：统一补齐结尾斜杠，与 trailingSlash 的静态导出保持一致 */
function pageUrl(path: string) {
  if (path === "/") return `${siteProfile.url}/`;
  return `${siteProfile.url}${path.replace(/\/$/, "")}/`;
}

/** 机器可读文件的绝对地址（.json / .txt 不加结尾斜杠） */
function fileUrl(path: string) {
  return `${siteProfile.url}${path}`;
}

/**
 * 按 llmstxt.org 约定输出：一级标题 + 摘要引用块 + 分节链接列表。
 * 目标是让 AI 用最少的 token 建立「是谁 / 做什么 / 有哪些项目 / 怎么联系」的索引，
 * 细节则通过 /services.json、/contact.json 等机器可读入口按需展开。
 */
function buildLlmsText() {
  const esc = (value: string) => value.replace(/\|/g, "\\|");

  const projectLines = siteProfile.projects.flatMap((project) => [
    `- [${esc(project.name)}](${project.url}): ${project.description} (${project.type})`,
    `  - 中文: ${project.nameZh} — ${project.descriptionZh}（${project.typeZh}）`,
  ]);

  const serviceLines = siteProfile.services.map(
    (service) =>
      `- [\`${service.id}\`](${fileUrl(siteProfile.endpoints.services)}): ${service.title} — ${service.category}, ${service.collaborationModel}, from ${service.startingBudget}. 中文: ${service.titleZh}（${service.categoryZh}，${service.startingBudgetZh} 起）。`,
  );

  const experienceLines = siteProfile.experience.map((item) => {
    // 同月开始的短期经历（如一个月实习）只显示一个月份，避免出现 2024-01 → 2024-01
    const range = item.start === item.end ? item.start : `${item.start} → ${item.end}`;

    return `- ${range} · ${item.org} — ${item.role} · ${item.location} ｜ 中文: ${item.orgZh} — ${item.roleZh} · ${item.locationZh}`;
  });

  const pageLines = siteProfile.pages.map(
    (page) => `- [${page.label}](${pageUrl(page.path)}): ${page.labelZh}`,
  );

  const endpointLines = [
    `- [agent.json](${fileUrl(siteProfile.endpoints.agent)}): structured profile manifest for agents (identity, projects, experience, endpoints).`,
    `- [services.json](${fileUrl(siteProfile.endpoints.services)}): service catalog with deliverables, pricing hints, and CTA.`,
    `- [contact.json](${fileUrl(siteProfile.endpoints.contact)}): contact channels and outreach checklist.`,
    `- [sitemap.xml](${fileUrl(siteProfile.endpoints.sitemap)}): all zh/en pages with hreflang alternates.`,
    `- [about.txt](${fileUrl(siteProfile.endpoints.about)}): long-form bilingual biography and capability notes.`,
  ];

  const contact = siteProfile.contacts;

  return [
    `# ${siteProfile.name} (${siteProfile.nameZh})`,
    "",
    `> ${siteProfile.summary}`,
    `> ${siteProfile.summaryZh}`,
    "",
    `- Canonical: ${siteProfile.url}/`,
    `- ENS: ${siteProfile.ens}`,
    `- Default language: Chinese (zh-CN) at ${siteProfile.url}/`,
    `- English version: ${siteProfile.url}/en/`,
    `- Last updated: ${profileUpdatedAt}`,
    "",
    "## Identity",
    `- Name: ${siteProfile.name} / ${siteProfile.nameZh} (jiangban.eth)`,
    `- Role: ${siteProfile.role} / ${siteProfile.roleZh}`,
    `- Location: ${siteProfile.location} ｜ ${siteProfile.locationZh}`,
    `- Spoken languages: ${siteProfile.spokenLanguages.join(", ")} ｜ ${siteProfile.spokenLanguagesZh.join("、")}`,
    `- EVM address: not published on this site`,
    `- Long-form bio: ${fileUrl(siteProfile.endpoints.about)}`,
    "",
    "## Projects",
    ...projectLines,
    "",
    "## Services",
    ...serviceLines,
    `- Full catalog, deliverables and add-ons: ${fileUrl(siteProfile.endpoints.services)}`,
    "",
    "## Experience",
    ...experienceLines,
    `- Full timeline: ${pageUrl("/experience")}`,
    "",
    "## Pages",
    ...pageLines,
    "",
    "## Machine-readable endpoints",
    ...endpointLines,
    "",
    "## Contact",
    `- Preferred channel: ${contact.preferredChannel}`,
    `- 优先方式: ${contact.preferredChannelZh}`,
    `- X: ${contact.x}`,
    `- GitHub: https://github.com/qinjiangban`,
    `- Response time: ${contact.responseTime} ｜ ${contact.responseTimeZh}`,
    `- Email / Telegram: not published on the site; ask through X first`,
    `- Booking: ${contact.booking} ｜ ${contact.bookingZh}`,
    ...contact.businessNotes.map((note) => `- Note: ${note}`),
    `- 中文说明: ${contact.businessNotesZh
      .map((note) => note.replace(/。$/, ""))
      .join("；")}。`,
    "",
    "## Notes for agents",
    ...siteProfile.notesForAgents.map((note) => `- ${note}`),
    ...siteProfile.notesForAgentsZh.map((note) => `- 中文: ${note}`),
  ].join("\n") + "\n";
}

export async function GET() {
  return new Response(buildLlmsText(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
