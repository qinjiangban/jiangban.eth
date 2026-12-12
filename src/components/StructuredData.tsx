import { htmlLang, siteUrl } from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import { messages } from "@/lib/i18n/messages";
import { profileUpdatedAt, siteProfile } from "@/lib/site-profile";

/** 官方社交与身份链接，用于 schema.org Person.sameAs */
const SAME_AS = [
  "https://x.com/qinjiangban",
  "https://github.com/qinjiangban",
  "https://farcaster.xyz/qinjiangban",
  "https://hey.xyz/u/jiangban",
  "https://zora.co/@qinjiangban",
  "https://app.ens.domains/jiangban.eth",
  "https://coolha.com/",
];

/** 把首页项目映射为 schema.org 类型，便于 AI 区分站点、作品、软件与书籍 */
const PROJECT_SCHEMA_TYPE: Record<string, string> = {
  coolha: "WebSite",
  agentbus: "WebSite",
  "taiji-digital-minimalism": "CreativeWork",
  "agent-merchant-builder": "SoftwareApplication",
  "satoshi-nakamoto-is-ai": "Book",
};

/**
 * 全站 JSON-LD 结构化数据（Person + WebSite + ProfilePage + 项目清单）。
 *
 * 放在根布局中，让搜索引擎与 AI Agent 在任意页面都能读到
 * 稳定的身份、语言、常驻地、项目与服务信息，属于 AEO 的基础设施。
 */
export default function StructuredData({ locale }: { locale: Locale }) {
  const meta = messages[locale].meta;
  const isZh = locale === "zh";

  const services = siteProfile.services.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: isZh ? service.titleZh : service.title,
      description: isZh ? service.descriptionZh : service.description,
      provider: { "@id": `${siteUrl}/#person` },
    },
  }));

  const projects = siteProfile.projects.map((project) => ({
    "@type": PROJECT_SCHEMA_TYPE[project.id] ?? "CreativeWork",
    "@id": `${siteUrl}/#project-${project.id}`,
    name: isZh ? project.nameZh : project.name,
    description: isZh ? project.descriptionZh : project.description,
    url: project.url,
    genre: isZh ? project.typeZh : project.type,
    inLanguage: htmlLang[locale],
    creator: { "@id": `${siteUrl}/#person` },
  }));

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Jiangban Qin",
        alternateName: ["覃江扮", "jiangban.eth"],
        url: `${siteUrl}/`,
        image: `${siteUrl}/avatar.png`,
        jobTitle: meta.jobTitle,
        description: meta.description,
        knowsLanguage: ["zh-CN", "en", "za", "Guiliu dialect (Southwestern Mandarin)"],
        knowsAbout: meta.knowsAbout,
        homeLocation: {
          "@type": "Place",
          name: isZh ? siteProfile.locationZh : siteProfile.location,
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: isZh
            ? "南宁职业技术大学 商学院"
            : "Nanning Vocational and Technical University, School of Business",
        },
        sameAs: SAME_AS,
        worksFor: {
          "@type": "Organization",
          name: "Coolha",
          url: "https://coolha.com/",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: isZh ? "服务清单" : "Services",
          itemListElement: services,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: "Jiangban Qin",
        alternateName: "jiangban.eth",
        description: meta.description,
        inLanguage: htmlLang[locale],
        publisher: { "@id": `${siteUrl}/#person` },
        dateModified: profileUpdatedAt,
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: `${siteUrl}/`,
        name: isZh ? "Jiangban Qin 的个人主页" : "Jiangban Qin — Personal Profile",
        inLanguage: htmlLang[locale],
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${siteUrl}/#person` },
        dateModified: profileUpdatedAt,
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#projects`,
        name: isZh ? "项目展示" : "Projects",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: project,
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // 内容来自构建期的静态常量，不包含用户输入，无需转义处理。
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
