import { localizePath } from "@/lib/i18n/config";
import { profileUpdatedAt, siteProfile } from "@/lib/site-profile";

export const dynamic = "force-static";

/** 站内页面在两种语言下的绝对地址 */
function pageUrls(path: string) {
  const withSlash = (value: string) =>
    value.endsWith("/") ? value : `${value}/`;

  return {
    zh: `${siteProfile.url}${withSlash(localizePath("zh", path))}`,
    en: `${siteProfile.url}${withSlash(localizePath("en", path))}`,
  };
}

function fileUrl(path: string) {
  return `${siteProfile.url}${path}`;
}

/**
 * Agent 清单：一个请求即可拿到身份、项目、经历、服务索引与全部机器可读入口。
 * 字段保持向后兼容（原有顶层字段不变），新增信息以追加为主。
 */
export async function GET() {
  return Response.json({
    schemaVersion: "1.1",
    updatedAt: profileUpdatedAt,
    name: siteProfile.name,
    nameZh: siteProfile.nameZh,
    role: siteProfile.role,
    roleZh: siteProfile.roleZh,
    url: siteProfile.url,
    canonical: `${siteProfile.url}/`,
    ens: siteProfile.ens,
    evmAddress: siteProfile.evmAddress,
    languages: {
      default: "zh-CN",
      available: ["zh-CN", "en"],
      paths: {
        "zh-CN": "/",
        en: "/en",
      },
      hreflang: {
        "zh-CN": "/",
        en: "/en",
        "x-default": "/",
      },
    },
    location: {
      en: siteProfile.location,
      zh: siteProfile.locationZh,
      timezone: siteProfile.timezone,
    },
    spokenLanguages: siteProfile.spokenLanguages,
    spokenLanguagesZh: siteProfile.spokenLanguagesZh,
    tagline: siteProfile.tagline,
    taglineZh: siteProfile.taglineZh,
    summary: siteProfile.summary,
    summaryZh: siteProfile.summaryZh,
    audience: siteProfile.audience,
    audienceZh: siteProfile.audienceZh,
    skills: siteProfile.skills,
    skillsZh: siteProfile.skillsZh,
    stack: siteProfile.stack,
    projects: siteProfile.projects.map((project) => ({
      id: project.id,
      name: project.name,
      nameZh: project.nameZh,
      type: project.type,
      typeZh: project.typeZh,
      url: project.url,
      description: project.description,
      descriptionZh: project.descriptionZh,
    })),
    experience: siteProfile.experience.map((item) => ({
      org: item.org,
      orgZh: item.orgZh,
      role: item.role,
      roleZh: item.roleZh,
      start: item.start,
      end: item.end,
      location: item.location,
      locationZh: item.locationZh,
      category: item.type,
    })),
    services: siteProfile.services.map((service) => ({
      id: service.id,
      title: service.title,
      titleZh: service.titleZh,
      category: service.category,
      categoryZh: service.categoryZh,
      startingBudget: service.startingBudget,
      startingBudgetZh: service.startingBudgetZh,
      detailUrl: fileUrl(siteProfile.endpoints.services),
      ctaUrl: service.ctaUrl,
    })),
    pages: siteProfile.pages.map((page) => ({
      path: page.path,
      label: page.label,
      labelZh: page.labelZh,
      urls: pageUrls(page.path),
    })),
    endpoints: {
      llmsTxt: fileUrl(siteProfile.endpoints.llms),
      agentJson: fileUrl(siteProfile.endpoints.agent),
      services: fileUrl(siteProfile.endpoints.services),
      contact: fileUrl(siteProfile.endpoints.contact),
      sitemap: fileUrl(siteProfile.endpoints.sitemap),
      about: fileUrl(siteProfile.endpoints.about),
    },
    preferredActions: siteProfile.preferredActions,
    contact: {
      preferredChannel: siteProfile.contacts.preferredChannel,
      preferredChannelZh: siteProfile.contacts.preferredChannelZh,
      responseTime: siteProfile.contacts.responseTime,
      responseTimeZh: siteProfile.contacts.responseTimeZh,
      x: siteProfile.contacts.x,
      email: siteProfile.contacts.email,
      telegram: siteProfile.contacts.telegram,
      channels: [
        {
          type: "x",
          label: "X (Twitter)",
          url: siteProfile.contacts.x,
          preferred: true,
        },
        {
          type: "github",
          label: "GitHub",
          url: "https://github.com/qinjiangban",
        },
        {
          type: "website",
          label: "Website",
          url: `${siteProfile.url}/`,
        },
        {
          type: "ens",
          label: "ENS",
          url: "https://app.ens.domains/jiangban.eth",
        },
      ],
    },
    socials: siteProfile.socials,
    notesForAgents: siteProfile.notesForAgents,
    notesForAgentsZh: siteProfile.notesForAgentsZh,
  });
}
